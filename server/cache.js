/**
 * Simple in-memory cache layer using node-cache.
 * TTL-based — entries expire automatically.
 *
 * Used for GET /api/projects and GET /api/projects/:id
 * to reduce database load on a low-traffic portfolio site.
 */
const NodeCache = require("node-cache");

// stdTTL: 300s (5 min), checkperiod: 60s
const cache = new NodeCache({ stdTTL: 300, checkperiod: 60 });

/**
 * Express middleware — returns cached response if available.
 * Only caches GET requests.
 */
function cacheMiddleware(duration = 300) {
  return (req, res, next) => {
    if (req.method !== "GET") return next();

    const key = req.originalUrl;
    const cached = cache.get(key);

    if (cached) {
      return res.json(cached);
    }

    // Override res.json to intercept and cache the response
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      cache.set(key, body, duration);
      return originalJson(body);
    };

    next();
  };
}

/**
 * Invalidate all project-related cache entries.
 * Called after any project create/update/delete.
 */
function invalidateProjectCache() {
  const keys = cache.keys();
  keys.forEach((key) => {
    if (key.startsWith("/api/projects")) {
      cache.del(key);
    }
  });
}

/**
 * Invalidate all enquiry-related cache entries.
 */
function invalidateEnquiryCache() {
  const keys = cache.keys();
  keys.forEach((key) => {
    if (key.startsWith("/api/enquiries")) {
      cache.del(key);
    }
  });
}

module.exports = {
  cache,
  cacheMiddleware,
  invalidateProjectCache,
  invalidateEnquiryCache,
};
