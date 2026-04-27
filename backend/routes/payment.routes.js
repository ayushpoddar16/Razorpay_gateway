const express  = require('express');
const router   = express.Router();
const {
  createOrder,
  verifyPayment
} = require('../controllers/payment.controller');

// ── POST /api/payment/create-order ────────────────
// Step 1: called when user clicks "Pay Now"
// Creates order in Razorpay + saves pending in MongoDB
router.post('/create-order', createOrder);

// ── POST /api/payment/verify-payment ─────────────
// Step 2: called after user completes payment
// Verifies signature — most important security step!
router.post('/verify-payment', verifyPayment);

module.exports = router;