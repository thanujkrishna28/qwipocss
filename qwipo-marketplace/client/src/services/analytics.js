import api from './api';

function rid() {
  try {
    if (crypto?.randomUUID) return crypto.randomUUID();
  } catch (_) {}
  return 'sess-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// Minimal client-side analytics dispatcher
// Falls back to console on failure; batches can be added later
const sessionId = (() => {
  try {
    const key = 'analytics_session_id';
    let val = localStorage.getItem(key);
    if (!val) {
      val = rid();
      localStorage.setItem(key, val);
    }
    return val;
  } catch (e) {
    return rid();
  }
})();

const basePayload = () => ({
  sessionId,
  ts: new Date().toISOString(),
  userId: safeUserId(),
});

function safeUserId() {
  try {
    const me = JSON.parse(localStorage.getItem('user') || 'null');
    return me?._id || me?.id || null;
  } catch (e) {
    return null;
  }
}

async function postSafe(url, data) {
  try {
    await api.post(url, data);
  } catch (e) {
    // Non-blocking
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.debug('[analytics] failed', url, e?.response?.status || e?.message);
    }
  }
}

export const Analytics = {
  // Search specific tracking to existing endpoint
  trackSearchPerformed({ query, filters, resultsCount }) {
    const payload = { ...basePayload(), query, filters, resultsCount };
    return postSafe('/search/analytics', { event: 'search_performed', ...payload });
  },

  // Generic events endpoint for the rest
  trackProductViewed({ productId, category }) {
    const payload = { ...basePayload(), productId, category };
    return postSafe('/events', { event: 'product_viewed', ...payload });
  },

  trackRecImpression({ surface, model, items }) {
    const payload = { ...basePayload(), surface, model, items };
    return postSafe('/events', { event: 'rec_impression', ...payload });
  },

  trackRecClick({ surface, model, itemId, position }) {
    const payload = { ...basePayload(), surface, model, itemId, position };
    return postSafe('/events', { event: 'rec_click', ...payload });
  },

  trackAddToCart({ items, source }) {
    const payload = { ...basePayload(), items, source };
    return postSafe('/events', { event: 'add_to_cart', ...payload });
  },

  trackPurchaseCompleted({ orderId, items, total, currency = 'INR' }) {
    const payload = { ...basePayload(), orderId, items, total, currency };
    return postSafe('/events', { event: 'purchase_completed', ...payload });
  },

  // A/B experiment exposure helper
  trackExperimentExposure({ experimentId, variant, surface }) {
    const payload = { ...basePayload(), experimentId, variant, surface };
    return postSafe('/events', { event: 'experiment_exposure', ...payload });
  },
};

export default Analytics;
