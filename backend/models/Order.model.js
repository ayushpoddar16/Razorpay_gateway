const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    // ── Customer info ──────────────────────────────
    customerName: {
      type:     String,
      required: [true, 'Customer name is required'],
      trim:     true,
    },

    customerEmail: {
      type:     String,
      required: [true, 'Customer email is required'],
      trim:     true,
      lowercase: true,
    },

    // ── Cart items snapshot ────────────────────────
    // We store a copy of items at time of order
    // so price changes don't affect old orders
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref:  'Product',
        },
        name:     { type: String, required: true },
        price:    { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1 },
        image:    { type: String },
      },
    ],

    // ── Order total ────────────────────────────────
    totalAmount: {
      type:     Number,
      required: [true, 'Total amount is required'],
      min:      [0, 'Amount cannot be negative'],
    },

    // ── Razorpay fields ────────────────────────────
    // These 3 fields come from Razorpay after payment
    razorpay_order_id: {
      type: String,
    },

    razorpay_payment_id: {
      type: String,
      // filled in after successful payment
    },

    razorpay_signature: {
      type: String,
      // HMAC signature — stored for audit trail
    },

    // ── Payment status ─────────────────────────────
    status: {
      type:    String,
      enum:    ['pending', 'paid', 'failed'],
      default: 'pending',
      // pending → order created, waiting for payment
      // paid    → payment verified successfully
      // failed  → payment failed or signature mismatch
    },
  },
  {
    timestamps: true,  // adds createdAt and updatedAt
  }
);

module.exports = mongoose.model('Order', orderSchema);