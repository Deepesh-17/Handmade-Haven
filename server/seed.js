/**
 * Seed Script — Pre-populates Handmade Haven with 10 sample products
 * Run with: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const connectDB = require('./config/db');

const sampleProducts = [
  {
    name: 'Strawberry Mini Bag',
    price: 549,
    description:
      'An adorable mini crochet bag shaped like a strawberry. Perfect for coins, earbuds, or tiny treasures. Made with soft cotton yarn in vibrant red with green accents.',
    category: 'bags',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop',
    madeToOrderDays: 4,
  },
  {
    name: 'Lavender Tote Bag',
    price: 899,
    description:
      'A roomy crochet tote bag in soft lavender. Great for beach trips, grocery runs, or everyday use. Features a sturdy bottom and comfortable handles.',
    category: 'bags',
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop',
    madeToOrderDays: 5,
  },
  {
    name: 'Pastel Rainbow Scrunchie Set',
    price: 249,
    description:
      'A set of 3 fluffy crochet scrunchies in pastel pink, lavender, and mint. Gentle on hair and irresistibly cute.',
    category: 'scrunchies',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop',
    madeToOrderDays: 2,
  },
  {
    name: 'Rose Gold Scrunchie',
    price: 149,
    description:
      'A single luxurious scrunchie in rose gold yarn. Adds a touch of elegance to any hairstyle.',
    category: 'scrunchies',
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400&h=400&fit=crop',
    madeToOrderDays: 2,
  },
  {
    name: 'Boba Tea Plushie',
    price: 599,
    description:
      'A squishy crochet boba tea cup plushie with a cute face. Makes a wonderful gift or desk companion. Approximately 15 cm tall.',
    category: 'plushies',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    madeToOrderDays: 5,
  },
  {
    name: 'Pink Bunny Plushie',
    price: 699,
    description:
      'A soft crochet bunny in blush pink with floppy ears and a little bow. Filled with hypoallergenic stuffing. Perfect for gifting.',
    category: 'plushies',
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400&h=400&fit=crop',
    madeToOrderDays: 6,
  },
  {
    name: 'Cloud Keychain',
    price: 179,
    description:
      'A tiny puffy cloud keychain in soft white yarn. Lightweight and adorable — makes every set of keys cuter.',
    category: 'keychains',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=400&fit=crop',
    madeToOrderDays: 2,
  },
  {
    name: 'Heart Keychain Duo',
    price: 229,
    description:
      'Two interlocking heart keychains — perfect for best friends or couples. Choose your color combination at checkout.',
    category: 'keychains',
    image: 'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?w=400&h=400&fit=crop',
    madeToOrderDays: 3,
  },
  {
    name: 'Sunflower Pot Cover',
    price: 399,
    description:
      'A cheerful sunflower-patterned crochet pot cover. Brightens up any plant corner. Fits pots 8–12 cm in diameter.',
    category: 'flower-pots',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop',
    madeToOrderDays: 4,
  },
  {
    name: 'Boho Macramé Pot Holder',
    price: 449,
    description:
      'A boho-style crochet pot holder with fringe details. Adds a cozy, earthy vibe to your home décor.',
    category: 'flower-pots',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400&h=400&fit=crop',
    madeToOrderDays: 5,
  },
];

const seedDB = async () => {
  await connectDB();

  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`✅ Inserted ${inserted.length} products`);

    // Create a default admin user if none exists
    const adminExists = await User.findOne({ email: 'admin@handmadehaven.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@handmadehaven.com',
        password: 'admin123',
        isAdmin: true,
      });
      console.log('👑 Created admin user: admin@handmadehaven.com / admin123');
    } else {
      console.log('ℹ️  Admin user already exists');
    }

    console.log('\n🧶 Database seeded successfully! Run the server to start.\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seedDB();
