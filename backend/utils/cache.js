// Simple in-memory cache implementation
// For production, use Redis or similar

class Cache {
  constructor() {
    this.cache = new Map();
    this.ttl = new Map();
  }

  set(key, value, ttlSeconds = 300) {
    this.cache.set(key, value);
    
    if (ttlSeconds > 0) {
      const expiresAt = Date.now() + (ttlSeconds * 1000);
      this.ttl.set(key, expiresAt);
      
      // Auto-cleanup
      setTimeout(() => {
        this.delete(key);
      }, ttlSeconds * 1000);
    }
  }

  get(key) {
    // Check if expired
    if (this.ttl.has(key)) {
      const expiresAt = this.ttl.get(key);
      if (Date.now() > expiresAt) {
        this.delete(key);
        return null;
      }
    }
    
    return this.cache.get(key) || null;
  }

  has(key) {
    return this.cache.has(key) && this.get(key) !== null;
  }

  delete(key) {
    this.cache.delete(key);
    this.ttl.delete(key);
  }

  clear() {
    this.cache.clear();
    this.ttl.clear();
  }

  size() {
    return this.cache.size;
  }
}

// Create singleton instance
const cache = new Cache();

// Cache middleware for Express
const cacheMiddleware = (ttlSeconds = 300) => {
  return (req, res, next) => {
    const key = `${req.method}:${req.originalUrl}`;
    const cachedResponse = cache.get(key);

    if (cachedResponse) {
      return res.json(cachedResponse);
    }

    // Override res.json to cache response
    const originalJson = res.json.bind(res);
    res.json = (data) => {
      cache.set(key, data, ttlSeconds);
      return originalJson(data);
    };

    next();
  };
};

module.exports = {
  cache,
  cacheMiddleware
};
