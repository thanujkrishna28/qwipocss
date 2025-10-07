/*
  Precompute jobs for recommendations
  - Builds item co-occurrence pairs from Orders
  - Optionally writes popular items per category
  - Caches results to Redis/in-memory via services/cache
*/

const mongoose = require('mongoose');
require('dotenv').config({ path: './config.env' });

const Order = require('../models/Order');
const Product = require('../models/Product');
const cache = require('../services/cache');

async function connect() {
  await mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  // eslint-disable-next-line no-console
  console.log('Connected to MongoDB for precompute');
}

async function precomputeCooccurrence({ minCount = 2, limitPerItem = 50, ttlSeconds = 3600 } = {}) {
  // Find all products that appeared in orders recently
  const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000); // last 90 days

  const productsInOrders = await Order.aggregate([
    { $match: { createdAt: { $gte: since } } },
    { $unwind: '$items' },
    { $group: { _id: '$items.productId', count: { $sum: 1 } } },
    { $match: { count: { $gte: 1 } } },
  ]);

  const itemIds = productsInOrders.map(p => p._id);
  // eslint-disable-next-line no-console
  console.log(`Found ${itemIds.length} items in orders for co-occurrence base`);

  for (const pid of itemIds) {
    const agg = [
      { $match: { 'items.productId': pid, createdAt: { $gte: since } } },
      { $unwind: '$items' },
      { $match: { 'items.productId': { $ne: pid } } },
      { $group: { _id: '$items.productId', count: { $sum: 1 } } },
      { $match: { count: { $gte: minCount } } },
      { $sort: { count: -1 } },
      { $limit: limitPerItem * 3 },
    ];

    const cooc = await Order.aggregate(agg);
    if (!cooc.length) continue;

    const ids = cooc.map(c => c._id);
    const countMap = new Map(cooc.map(c => [String(c._id), c.count]));

    const products = await Product.find({ _id: { $in: ids }, isActive: true, 'inventory.isInStock': true })
      .select('_id name images pricing rating inventory brand category')
      .lean();

    const ranked = products
      .map(p => ({
        productId: p._id,
        product: p,
        score: countMap.get(String(p._id)) || 0,
        reason: 'Customers also bought',
        type: 'cooccurrence',
      }))
      .sort((a, b) => (b.score - a.score) || ((b.product?.rating?.average || 0) - (a.product?.rating?.average || 0)))
      .slice(0, limitPerItem);

    const cacheKey = `cooc:${pid}:${limitPerItem}`;
    await cache.set(cacheKey, ranked, ttlSeconds);
  }
  // eslint-disable-next-line no-console
  console.log('Co-occurrence precompute completed');
}

async function main() {
  try {
    await connect();
    await precomputeCooccurrence();
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Precompute job failed', e);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

if (require.main === module) {
  main();
}
