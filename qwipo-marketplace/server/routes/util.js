const express = require('express');
const router = express.Router();

// Simple placeholder image generator using SVG
// GET /api/placeholder/:w/:h?bg=EEE&fg=555&text=WxH
router.get('/placeholder/:w/:h', (req, res) => {
  const w = Math.max(1, Math.min(parseInt(req.params.w) || 300, 2000));
  const h = Math.max(1, Math.min(parseInt(req.params.h) || 200, 2000));
  const bg = (req.query.bg || 'EEEEEE').replace(/[^0-9A-Fa-f]/g, '').slice(0, 6) || 'EEEEEE';
  const fg = (req.query.fg || '555555').replace(/[^0-9A-Fa-f]/g, '').slice(0, 6) || '555555';
  const text = (req.query.text || `${w}x${h}`).toString().slice(0, 50);

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <rect width="100%" height="100%" fill="#${bg}"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#${fg}" font-family="Arial, Helvetica, sans-serif" font-size="${Math.floor(Math.min(w,h)/6)}">${text}</text>
</svg>`;

  res.setHeader('Content-Type', 'image/svg+xml');
  res.send(svg);
});

module.exports = router;
