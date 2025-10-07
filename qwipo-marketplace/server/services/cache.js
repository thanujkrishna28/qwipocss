// Cache abstraction: tries Redis, falls back to in-memory TTL Map
let redisClient = null;
try {
  // Lazy require to avoid runtime crash if not installed
  // Install with: npm i redis
  const { createClient } = require('redis');
  if (process.env.REDIS_URL) {
    redisClient = createClient({ url: process.env.REDIS_URL });
    redisClient.on('error', (err) => console.error('[redis] client error', err));
    // Start connect but don't await here to keep import sync
    redisClient.connect().catch(() => {
      console.warn('[cache] Redis connect failed, using in-memory');
      redisClient = null;
    });
  }
} catch (e) {
  // redis not installed; we will fallback
}

class MemoryCache {
  constructor() {
    this.store = new Map();
  }
  _isExpired(entry) { return entry && entry.expiresAt && Date.now() > entry.expiresAt; }
  async get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (this._isExpired(entry)) { this.store.delete(key); return null; }
    return entry.value;
  }
  async set(key, value, ttlSeconds = 300) {
    const expiresAt = ttlSeconds ? Date.now() + ttlSeconds * 1000 : null;
    this.store.set(key, { value, expiresAt });
  }
}

const mem = new MemoryCache();

module.exports = {
  async get(key) {
    if (redisClient) {
      try {
        const val = await redisClient.get(key);
        return val ? JSON.parse(val) : null;
      } catch (_) { /* fall back */ }
    }
    return mem.get(key);
  },
  async set(key, value, ttlSeconds = 300) {
    if (redisClient) {
      try {
        const str = JSON.stringify(value);
        if (ttlSeconds) {
          await redisClient.setEx(key, ttlSeconds, str);
        } else {
          await redisClient.set(key, str);
        }
        return;
      } catch (_) { /* fall back */ }
    }
    return mem.set(key, value, ttlSeconds);
  }
};
