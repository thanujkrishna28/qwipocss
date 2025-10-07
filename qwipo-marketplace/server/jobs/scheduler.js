// Lightweight daily scheduler without external deps
// Schedules embed_products and precompute jobs at ~03:10 local time daily

const path = require('path');

function msUntilNext(hour, minute) {
  const now = new Date();
  const next = new Date(now);
  next.setHours(hour, minute, 0, 0);
  if (next <= now) next.setDate(next.getDate() + 1);
  return next - now;
}

async function runJobs() {
  try {
    console.log('[scheduler] Running daily jobs: embed_products, precompute');
    // Run as separate node processes to avoid blocking main loop (optional)
    // For now, require the files which execute immediately.
    require(path.join(__dirname, 'embed_products.js'));
    require(path.join(__dirname, 'precompute.js'));
  } catch (e) {
    console.error('[scheduler] Job run error:', e.message);
  }
}

function scheduleDaily(hour = 3, minute = 10) {
  const delay = msUntilNext(hour, minute);
  console.log(`[scheduler] First run in ${Math.round(delay / 60000)} minutes`);
  setTimeout(() => {
    runJobs();
    setInterval(runJobs, 24 * 60 * 60 * 1000);
  }, delay);
}

module.exports = { scheduleDaily };
