const Product = require('./models/Product.model');

const products = [
  {
    name:        'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise cancellation. 30-hour battery.',
    price:       1,
    category:    'Audio',
    image:       'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    stock:       15,
  },
  {
    name:        'Samsung 4K Smart TV 55"',
    description: 'Crystal clear 4K with built-in voice assistant.',
    price:       2,
    category:    'Television',
    image:       'https://unsplash.com/photos/flat-screen-tv-ngMtsE5r9eI',
    stock:       8,
  },
  {
    name:        'OnePlus 12 Smartphone',
    description: 'Snapdragon 8 Gen 3. 50MP triple camera system.',
    price:       3,
    category:    'Smartphones',
    image:       'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
    stock:       25,
  },
  {
    name:        'iPad Air M2',
    description: 'Supercharged by M2 chip. 10.9-inch Liquid Retina display.',
    price:       4,
    category:    'Tablets',
    image:       'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
    stock:       12,
  },
  {
    name:        'Logitech MX Master 3 Mouse',
    description: 'Ultra-fast scrolling. Works on any surface.',
    price:       5,
    category:    'Accessories',
    image:       'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    stock:       30,
  },
];

module.exports = async function seedProducts() {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(products);
    console.log('🌱 Products seeded!');
  } else {
    console.log('✅ Products already exist — skipping seed');
  }
};