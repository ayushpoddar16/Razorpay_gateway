const Razorpay = require('razorpay');
const crypto   = require('crypto');   // built-in Node.js — do NOT npm install
const Order    = require('../models/Order.model');

// initialise Razorpay with your keys from .env
const razorpay = new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});


// ═══════════════════════════════════════════════════
// FUNCTION 1 — createOrder
// Called when user clicks "Pay Now" in Cart.jsx
// ═══════════════════════════════════════════════════
exports.createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, items, totalAmount } = req.body;

    // 1. validate the cart
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    // 2. create an order on Razorpay servers
    //    amount must be in PAISE — ₹500 = 50000 paise
    const razorpayOrder = await razorpay.orders.create({
      amount:   Math.round(totalAmount * 100),
      currency: 'INR',
      receipt:  `receipt_${Date.now()}`,
    });

    // 3. save order in our MongoDB (status: pending)
    const order = await Order.create({
      customerName,
      customerEmail,
      items,
      totalAmount,
      razorpay_order_id: razorpayOrder.id,
      status: 'pending',
    });

    // 4. send back to React so it can open the popup
    res.status(200).json({
      success:   true,
      order_id:  razorpayOrder.id,      // Razorpay order ID
      amount:    razorpayOrder.amount,  // in paise
      currency:  razorpayOrder.currency,
      key_id:    process.env.RAZORPAY_KEY_ID,  // safe to send
      dbOrderId: order._id,             // our MongoDB _id
    });

  } catch (error) {
    console.error('createOrder error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};


// ═══════════════════════════════════════════════════
// FUNCTION 2 — verifyPayment
// Called AFTER user pays — verifies the payment
// is genuine using HMAC-SHA256 signature check
// ═══════════════════════════════════════════════════
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,    // from Razorpay popup handler
      razorpay_payment_id,  // from Razorpay popup handler
      razorpay_signature,   // from Razorpay popup handler
    } = req.body;

    // 1. re-create expected signature using our Secret Key
    //    format:  "order_id|payment_id"
    const body     = razorpay_order_id + '|' + razorpay_payment_id;
    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    // 2. compare — if they match, payment is 100% genuine
    const isGenuine = expected === razorpay_signature;

    if (!isGenuine) {
      // signatures don't match — payment is fake or tampered!
      await Order.findOneAndUpdate(
        { razorpay_order_id },
        { status: 'failed' }
      );
      return res.status(400).json({
        success: false,
        message: 'Payment verification failed!'
      });
    }

    // 3. genuine! update order in MongoDB → paid
    const order = await Order.findOneAndUpdate(
      { razorpay_order_id },
      {
        razorpay_payment_id,
        razorpay_signature,
        status: 'paid',
      },
      { new: true }  // return updated document
    );

    res.status(200).json({
      success: true,
      message: 'Payment verified!',
      order,
    });

  } catch (error) {
    console.error('verifyPayment error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};