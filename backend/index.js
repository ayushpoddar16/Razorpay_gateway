require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const connectDB = require('./db');  // ← import
const seedProducts = require('./seedProduct');  // ← import seed function

const app = express();

// ── Middleware ──
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// ── Connect to MongoDB first, then start server ──
connectDB().then(async () => {
  // ── Seed products ──
  await seedProducts();

  // ── Routes ──
  app.use('/api/products', require('./routes/product.routes'));
  app.use('/api/payment',  require('./routes/payment.routes'));
  app.use('/api/orders',   require('./routes/order.routes'));

  // ── Start server ──
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });

});