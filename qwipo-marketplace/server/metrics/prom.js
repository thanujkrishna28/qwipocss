const client = require('prom-client');

// Create a Registry which registers the metrics
const register = new client.Registry();

// Add default metrics to the registry
client.collectDefaultMetrics({ register });

// Histograms for HTTP request durations (you can add route labels from middleware later)
const httpRequestDurationSeconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.05, 0.1, 0.2, 0.3, 0.5, 1, 2, 5]
});
register.registerMetric(httpRequestDurationSeconds);

// Simple middleware to time requests. Use cautiously to avoid double-counting.
function metricsMiddleware(req, res, next) {
  const end = httpRequestDurationSeconds.startTimer({ method: req.method });
  const originalEnd = res.end;
  res.end = function (...args) {
    try {
      // Prefer Express route pattern to avoid cardinality explosion
      let route = (req.baseUrl || '') + (req.route?.path || '');
      if (!route || route === '') {
        // Fallback: coarse-grain on known API prefixes
        if (req.originalUrl?.startsWith('/api/products')) route = '/api/products';
        else if (req.originalUrl?.startsWith('/api/search')) route = '/api/search';
        else if (req.originalUrl?.startsWith('/api/recommendations')) route = '/api/recommendations';
        else if (req.originalUrl?.startsWith('/api/dashboard')) route = '/api/dashboard';
        else if (req.originalUrl?.startsWith('/api/auth')) route = '/api/auth';
        else if (req.originalUrl?.startsWith('/metrics')) route = '/metrics';
        else if (req.originalUrl?.startsWith('/health')) route = '/health';
        else if (req.originalUrl?.startsWith('/ready')) route = '/ready';
        else route = 'unmatched';
      }
      const code = res.statusCode;
      end({ route, code });
    } catch (_) {
      end({ route: 'unmatched', code: res.statusCode });
    }
    originalEnd.apply(this, args);
  };
  next();
}

async function getPromMetrics(req, res) {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (ex) {
    res.status(500).end(ex.message);
  }
}

module.exports = { register, metricsMiddleware, getPromMetrics };
