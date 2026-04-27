const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, 'Product name is required'],
      trim:     true,
    },

    description: {
      type:  String,
      trim:  true,
    },

    price: {
      type:     Number,
      required: [true, 'Price is required'],
      min:      [0, 'Price cannot be negative'],
    },

    image: {
      type:    String,
      default: 'https://via.placeholder.com/400x300?text=No+Image',
    },

    category: {
      type:    String,
      default: 'General',
      trim:    true,
    },

    stock: {
      type:    Number,
      default: 10,
      min:     [0, 'Stock cannot be negative'],
    },
  },
  {
    timestamps: true,   // adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model('Product', productSchema);