const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const aiService = require('../services/aiService');
const Order = require('../models/Order');

// Generic analytics/events ingestion endpoint
// Expects body with at least { event, sessionId, ts, ... }
router.post('/', auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const { event, sessionId, ts, ...rest } = req.body || {};

    if (!event || !sessionId) {
      return res.status(400).json({ success: false, message: 'Missing event or sessionId' });
    }

    // Normalize common event types
    switch (event) {
      case 'product_viewed': {
        const { productId, category } = rest;
        await aiService.trackUserBehavior(userId, sessionId, 'view_product', {
          productId,
          category,
          timestamp: ts ? new Date(ts) : new Date(),
        });
        break;
      }
      case 'rec_impression': {
        const { surface, model, items = [] } = rest;
        await aiService.trackUserBehavior(userId, sessionId, 'rec_impression', {
          surface,
          model,
          items,
          timestamp: ts ? new Date(ts) : new Date(),
        });
        break;
      }
      case 'rec_click': {
        const { surface, model, itemId, position } = rest;
        await aiService.trackUserBehavior(userId, sessionId, 'rec_click', {
          surface,
          model,
          productId: itemId,
          position,
          timestamp: ts ? new Date(ts) : new Date(),
        });
        break;
      }
      case 'add_to_cart': {
        const { items = [], source } = rest;
        await aiService.trackUserBehavior(userId, sessionId, 'add_to_cart', {
          items,
          source,
          timestamp: ts ? new Date(ts) : new Date(),
        });
        break;
      }
      case 'purchase_completed': {
        const { orderId, items = [], total = 0, currency = 'INR' } = rest;
        // Persist an Order document for downstream co-occurrence
        if (items.length) {
          try {
            await Order.create({
              userId,
              items: items.map((it) => ({
                productId: it.productId,
                name: it.name,
                brand: it.brand,
                category: it.category,
                price: it.price || 0,
                quantity: it.qty || it.quantity || 1,
              })),
              total,
              currency,
              status: 'paid',
            });
          } catch (e) {
            // Non-blocking, still track behavior
          }
        }
        await aiService.trackUserBehavior(userId, sessionId, 'purchase', {
          orderId,
          products: items.map((it) => ({ productId: it.productId, quantity: it.qty || 1 })),
          orderValue: total,
          timestamp: ts ? new Date(ts) : new Date(),
        });
        break;
      }
      case 'search_performed': {
        const { query, filters, resultsCount } = rest;
        await aiService.trackUserBehavior(userId, sessionId, 'search', {
          searchQuery: query,
          filters,
          results: resultsCount,
          timestamp: ts ? new Date(ts) : new Date(),
        });
        break;
      }
      default: {
        // Store as generic
        await aiService.trackUserBehavior(userId, sessionId, event, {
          ...rest,
          timestamp: ts ? new Date(ts) : new Date(),
        });
      }
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Events ingest error:', error);
    res.status(500).json({ success: false, message: 'Failed to record event' });
  }
});

module.exports = router;
