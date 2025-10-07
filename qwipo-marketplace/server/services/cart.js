const Product = require('../models/Product');
const aiService = require('./aiService');
const cache = require('./cache');

function dedupeById(items) {
  const seen = new Set();
  const out = [];
  for (const it of items) {
    const id = (it.product?._id || it.productId || it._id || '').toString();
    if (id && !seen.has(id)) { seen.add(id); out.push(it); }
  }
  return out;
}

async function getCartRecommendations(userId, items = [], limit = 12) {
  const key = `cartrec:${userId}:${items.map(i => `${i.productId}:${i.qty}`).join(',')}:${limit}`;
  const cached = await cache.get(key);
  if (cached) return cached;

  const productIds = items.map(i => i.productId).filter(Boolean);
  const inCart = await Product.find({ _id: { $in: productIds } }).lean();

  // 1) Co-occurrence per cart item
  const coocAll = [];
  for (const p of inCart) {
    const recs = await aiService.getCooccurrence(p._id.toString(), Math.ceil(limit / inCart.length) + 2);
    coocAll.push(...recs);
  }

  // 2) Bundles for user
  const bundles = await aiService.getPersonalizedBundles(userId, Math.max(3, Math.floor(limit / 3)));

  // 3) Semantic substitutes for OOS/low-stock items
  const substitutes = [];
  for (const p of inCart) {
    if (!p.inventory?.isInStock || (p.inventory.quantity || 0) < (p.inventory.minStockLevel || 10)) {
      const q = `${p.brand} ${p.name} ${p.category}`;
      const sem = await aiService.semanticSearch(q, { category: p.category, brand: p.brand }, 6);
      substitutes.push(...sem.map(prod => ({ product: prod, reason: 'substitute', type: 'semantic' })));
    }
  }

  // Flatten to product objects
  const fromCooc = coocAll.map(r => r.product || r).filter(Boolean).map(p => ({ product: p, reason: 'cooccurrence', type: 'cooc' }));
  const fromBundles = (bundles || []).flatMap(b => (b.products || []).map(p => ({ product: p, reason: b.reason || 'bundle', type: 'bundle' })));

  let merged = dedupeById([...fromCooc, ...fromBundles, ...substitutes]);

  // Filter to active, in-stock
  merged = merged.filter(x => x.product?.isActive && x.product?.inventory?.isInStock);

  const result = merged.slice(0, limit);
  await cache.set(key, result, 300);
  return result;
}

module.exports = { getCartRecommendations };
