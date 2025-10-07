const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Personalization = require('../models/Personalization');
const UserBehavior = require('../models/UserBehavior');
const aiService = require('../services/aiService');

// Retailer dashboard: personalized overview
router.get('/retailer', auth, authorize('retailer'), async (req, res) => {
  try {
    const userId = req.user.id;

    // Recommendations (hybrid)
    const recommendations = await aiService.generateRecommendations(userId, 10);

    // Recently viewed or searched items by this user (last 14 days)
    const since = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
    const recentBehavior = await UserBehavior.aggregate([
      { $match: { userId: req.user._id, createdAt: { $gte: since }, eventType: { $in: ['view_product', 'search_click'] } } },
      { $sort: { createdAt: -1 } },
      { $limit: 20 }
    ]);

    // Quick re-order suggestions: frequently purchased categories/brands
    const profile = await Personalization.findOne({ userId }).lean();
    const frequentCats = (profile?.preferences?.categories || [])
      .filter(c => c.score > 0.6)
      .map(c => c.category);
    const reorderSuggestions = await Product.find({
      isActive: true,
      'inventory.isInStock': true,
      ...(frequentCats.length ? { category: { $in: frequentCats } } : {})
    })
      .select('name brand category images pricing inventory rating')
      .sort({ 'rating.average': -1, createdAt: -1 })
      .limit(12)
      .lean();

    res.json({
      success: true,
      data: {
        recommendations,
        recentBehavior,
        reorderSuggestions
      }
    });
  } catch (err) {
    console.error('Retailer dashboard error:', err);
    res.status(500).json({ success: false, message: 'Failed to load retailer dashboard' });
  }
});

// Distributor dashboard: catalog and demand overview
router.get('/distributor', auth, authorize('distributor'), async (req, res) => {
  try {
    const distributorId = req.user._id;
    const now = new Date();
    const start30d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    // Preload my product IDs for joins
    const myProducts = await Product.find({ distributor: distributorId }).select('_id').lean();
    const myIds = new Set(myProducts.map(p => p._id.toString()));

    // Basic catalog metrics
    const [activeCount, lowStockProducts, recentProducts] = await Promise.all([
      Product.countDocuments({ distributor: distributorId, isActive: true }),
      Product.find({ distributor: distributorId, isActive: true, 'inventory.isInStock': true, 'inventory.quantity': { $lt: 20 } })
        .select('name sku inventory pricing images rating category')
        .sort({ 'inventory.quantity': 1 })
        .limit(20)
        .lean(),
      Product.find({ distributor: distributorId, isActive: true })
        .select('name sku pricing images createdAt category')
        .sort({ createdAt: -1 })
        .limit(10)
        .lean()
    ]);

    // Orders and revenue metrics (last 30 days)
    const recentOrders = await Order.find({ createdAt: { $gte: start30d } }).lean();
    // Filter order items to those belonging to this distributor
    const incomingOrders = [];
    let totalRevenue30d = 0;
    const statusCounts = { placed: 0, paid: 0, fulfilled: 0, cancelled: 0 };
    const dailyRevenue = new Map(); // yyyy-mm-dd -> revenue
    const productTurnover = new Map(); // productId -> qty sold
    const retailerFrequency = new Map(); // userId -> count/value

    for (const o of recentOrders) {
      const itemsForMe = (o.items || []).filter(it => myIds.has(it.productId.toString()));
      if (itemsForMe.length > 0) {
        incomingOrders.push(o);
        statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;

        const dayKey = o.createdAt ? new Date(o.createdAt).toISOString().slice(0, 10) : now.toISOString().slice(0, 10);
        let orderRevenueForMe = 0;
        for (const it of itemsForMe) {
          orderRevenueForMe += (it.price || 0) * (it.quantity || 0);
          productTurnover.set(it.productId.toString(), (productTurnover.get(it.productId.toString()) || 0) + (it.quantity || 0));
        }
        totalRevenue30d += orderRevenueForMe;
        dailyRevenue.set(dayKey, (dailyRevenue.get(dayKey) || 0) + orderRevenueForMe);

        // Retailer frequency/value
        const rf = retailerFrequency.get(o.userId?.toString() || 'unknown') || { orders: 0, value: 0 };
        rf.orders += 1;
        rf.value += orderRevenueForMe;
        retailerFrequency.set(o.userId?.toString() || 'unknown', rf);
      }
    }

    // Build timeseries for last 14 days for charts
    const days = 14;
    const revenueSeries = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      revenueSeries.push({ date: d, revenue: dailyRevenue.get(d) || 0 });
    }

    // Fast vs slow moving products (by qty in last 30 days)
    const turnoverArr = Array.from(productTurnover.entries());
    turnoverArr.sort((a, b) => b[1] - a[1]);
    const fastMovingIds = turnoverArr.slice(0, 10).map(([id]) => id);
    const slowMovingIds = turnoverArr.slice(-10).map(([id]) => id);
    const [fastMoving, slowMoving] = await Promise.all([
      Product.find({ _id: { $in: fastMovingIds } }).select('name sku pricing inventory rating category images').lean(),
      Product.find({ _id: { $in: slowMovingIds } }).select('name sku pricing inventory rating category images').lean()
    ]);

    // Top retailers by frequency/value
    const topRetailers = Array.from(retailerFrequency.entries())
      .map(([userId, v]) => ({ userId, orders: v.orders, value: v.value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);

    // Recommendation feedback (what AI suggests platform-wide) — can be filtered by category later
    const trending = await aiService.getTrendingProducts(10);

    res.json({
      success: true,
      data: {
        overview: {
          totalRetailersConnected: topRetailers.length, // proxy via recent buyers; can be expanded to all-time
          totalOrdersThisMonth: incomingOrders.length,
          inventoryActiveCount: activeCount,
          revenue30d: totalRevenue30d
        },
        productManagement: {
          recentProducts
        },
        orders: {
          statusCounts,
          recent: incomingOrders.slice(0, 20)
        },
        revenueAnalytics: {
          series14d: revenueSeries
        },
        inventoryAnalytics: {
          lowStockAlerts: lowStockProducts,
          fastMoving,
          slowMoving
        },
        retailerInsights: {
          topRetailers
        },
        recommendationFeedback: {
          trending, // placeholder for AI bundle approvals
          suggestedBundles: []
        },
        notifications: {
          // real-time handled via socket.io; this payload can be extended
          hasRealtime: true
        }
      }
    });
  } catch (err) {
    console.error('Distributor dashboard error:', err);
    res.status(500).json({ success: false, message: 'Failed to load distributor dashboard' });
  }
});

module.exports = router;
