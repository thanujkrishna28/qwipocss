const express = require('express');
const mongoose = require('mongoose');
const { auth, authorize } = require('../middleware/auth');
const Order = require('../models/Order');
const Product = require('../models/Product');

const router = express.Router();

// Retailer: place order
router.post('/', auth, authorize('retailer'), async (req, res) => {
  try {
    const { items = [] } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Items array required' });
    }

    // Fetch product details and compute totals
    const productIds = items.map(i => new mongoose.Types.ObjectId(i.productId));
    const products = await Product.find({ _id: { $in: productIds }, isActive: true });

    if (products.length !== items.length) {
      return res.status(400).json({ success: false, message: 'One or more products not found or inactive' });
    }

    // Build order items and validate stock
    const orderItems = [];
    let total = 0;
    for (const reqItem of items) {
      const prod = products.find(p => p._id.toString() === reqItem.productId);
      const qty = Math.max(1, parseInt(reqItem.quantity || 1));
      if (!prod.inventory?.isInStock || prod.inventory.quantity < qty) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${prod.name}` });
      }
      orderItems.push({
        productId: prod._id,
        name: prod.name,
        brand: prod.brand,
        category: prod.category,
        price: prod.pricing?.sellingPrice || 0,
        quantity: qty,
      });
      total += (prod.pricing?.sellingPrice || 0) * qty;
    }

    // Decrement stock optimistically
    for (const reqItem of items) {
      const prod = products.find(p => p._id.toString() === reqItem.productId);
      const qty = Math.max(1, parseInt(reqItem.quantity || 1));
      prod.inventory.quantity = Math.max(0, (prod.inventory.quantity || 0) - qty);
      prod.inventory.isInStock = prod.inventory.quantity > 0;
      await prod.save();
    }

    const order = await Order.create({
      userId: req.user._id,
      items: orderItems,
      total,
      currency: 'INR',
      status: 'placed',
    });

    // Emit Socket.IO events: to retailer room and distributor rooms
    try {
      const io = req.io;
      if (io) {
        io.to(`user:${req.user._id.toString()}`).emit('order:placed', { orderId: order._id, total });
        // Emit to each distributor owning products in this order
        const productIds = orderItems.map(i => i.productId);
        const owners = await Product.find({ _id: { $in: productIds } }).select('distributor').lean();
        const uniqueOwners = [...new Set(owners.map(o => o.distributor?.toString()).filter(Boolean))];
        for (const d of uniqueOwners) {
          io.to(`user:${d}`).emit('order:placed', { orderId: order._id, total });
        }
      }
    } catch (_) {}

    res.status(201).json({ success: true, data: order });
  } catch (err) {
    console.error('Place order error:', err);
    res.status(500).json({ success: false, message: 'Failed to place order' });
  }
});

// Retailer: list my orders
router.get('/', auth, authorize('retailer'), async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      Order.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Order.countDocuments({ userId: req.user._id })
    ]);

    res.json({ success: true, data: { orders, pagination: { current: page, pages: Math.ceil(total / limit), total } } });
  } catch (err) {
    console.error('List orders error:', err);
    res.status(500).json({ success: false, message: 'Failed to list orders' });
  }
});

// Retailer: get order by id (must own)
router.get('/:id', auth, authorize('retailer'), async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user._id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (err) {
    console.error('Get order error:', err);
    res.status(500).json({ success: false, message: 'Failed to get order' });
  }
});

// Distributor: incoming orders
router.get('/incoming/list', auth, authorize('distributor'), async (req, res) => {
  try {
    // Find products belonging to distributor
    const myProducts = await Product.find({ distributor: req.user._id }).select('_id').lean();
    const myProductIds = new Set(myProducts.map(p => p._id.toString()));

    const orders = await Order.find({ 'items.0': { $exists: true } }).sort({ createdAt: -1 }).lean();
    const incoming = orders.filter(o => (o.items || []).some(it => myProductIds.has(it.productId.toString())));

    res.json({ success: true, data: incoming });
  } catch (err) {
    console.error('Incoming orders error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch incoming orders' });
  }
});

// Distributor: update order status
router.put('/:id/status', auth, authorize('distributor'), async (req, res) => {
  try {
    const { status } = req.body || {};
    const allowed = ['paid', 'fulfilled', 'cancelled'];
    if (!allowed.includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' });

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    // If cancelling, optionally restore stock only for this distributor's products
    if (status === 'cancelled') {
      const myProducts = await Product.find({ distributor: req.user._id }).select('_id inventory').lean();
      const myIds = new Set(myProducts.map(p => p._id.toString()));
      for (const it of order.items) {
        if (myIds.has(it.productId.toString())) {
          await Product.updateOne(
            { _id: it.productId },
            { $inc: { 'inventory.quantity': it.quantity } }
          );
          const updated = await Product.findById(it.productId);
          if (updated) {
            updated.inventory.isInStock = updated.inventory.quantity > 0;
            await updated.save();
          }
        }
      }
    }

    order.status = status;
    await order.save();
    // Emit status update to retailer and distributors
    try {
      const io = req.io;
      if (io) {
        io.to(`user:${order.userId.toString()}`).emit('order:status', { orderId: order._id, status });
        const owners = await Product.find({ _id: { $in: order.items.map(i => i.productId) } }).select('distributor').lean();
        const uniqueOwners = [...new Set(owners.map(o => o.distributor?.toString()).filter(Boolean))];
        for (const d of uniqueOwners) {
          io.to(`user:${d}`).emit('order:status', { orderId: order._id, status });
        }
      }
    } catch (_) {}

    res.json({ success: true, data: order });
  } catch (err) {
    console.error('Update order status error:', err);
    res.status(500).json({ success: false, message: 'Failed to update order status' });
  }
});

module.exports = router;
