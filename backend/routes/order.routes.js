const express = require('express');
const router  = express.Router();
const Order   = require('../models/Order.model');

// ── GET /api/orders ───────────────────────────────
// Returns all orders, newest first
// Used in Orders.jsx (order history page)
router.get('/', async (req, res) => {
  try {
    const orders = await Order
      .find()
      .sort({ createdAt: -1 });  // newest first
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/orders/:id ───────────────────────────
// Returns single order — for order detail / success page
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order)
      return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;