/*
  Job: Backfill Product.aiEmbedding using AIService.generateProductEmbedding()
  Usage: node jobs/embed_products.js
*/

const mongoose = require('mongoose');
require('dotenv').config({ path: './config.env' });

const Product = require('../models/Product');
const aiService = require('../services/aiService');

async function connect() {
  await mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('Connected to MongoDB for embedding backfill');
}

async function backfillEmbeddings({ batchSize = 200 } = {}) {
  let processed = 0;
  const cursor = Product.find({ isActive: true }).cursor();
  for (let doc = await cursor.next(); doc != null; doc = await cursor.next()) {
    try {
      const embedding = await aiService.generateProductEmbedding(doc);
      if (Array.isArray(embedding) && embedding.length) {
        doc.aiEmbedding = embedding;
        await doc.save();
      }
      processed += 1;
      if (processed % batchSize === 0) {
        console.log(`Processed ${processed} products...`);
      }
    } catch (e) {
      console.error('Failed to embed product', doc?._id?.toString(), e.message);
    }
  }
  console.log(`Embedding backfill completed. Total processed: ${processed}`);
}

async function main() {
  try {
    await connect();
    await backfillEmbeddings();
  } catch (e) {
    console.error('Embed job failed', e);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

if (require.main === module) {
  main();
}
