const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const { getCartRecommendations } = require('../services/cart');

// POST /api/cart/recommendations
// body: { items: [{ productId, qty }] }
router.post('/recommendations', auth, authorize('retailer'), async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const items = Array.isArray(req.body?.items) ? req.body.items : [];

    if (items.length === 0) {
      return res.json({ success: true, data: [] });
    }

    const recs = await getCartRecommendations(userId, items, 12);
    res.json({ success: true, data: recs });
  } catch (err) {
    console.error('Cart recommendations error:', err);
    res.status(500).json({ success: false, message: 'Failed to get cart recommendations' });
  }
});

module.exports = router;
