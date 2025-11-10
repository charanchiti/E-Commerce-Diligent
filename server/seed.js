require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const connectDB = require('./config/db');

const products = [
  {
    name: 'Acme Wireless Headphones',
    description: 'Comfortable over-ear headphones with active noise cancellation and 30h battery life.',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1518444024987-6a0b8d18c3a6?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=9b1d7c96b879c4c2b1e9f5a2b6f8c8f6',
    countInStock: 25,
    category: 'audio'
  },
  {
    name: 'Solar Smartwatch',
    description: 'Fitness focused smartwatch with heart rate monitor and solar charging.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=7a2d2d6a0b3e6d8e9f3b1c2d4e5f6a7b',
    countInStock: 12,
    category: 'wearables'
  },
  {
    name: 'Ultra 4K Monitor',
    description: '27-inch 4K IPS monitor with HDR support and slim bezels.',
    price: 329.0,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3b8ae6f5c1a6a7d9b8f6c5b4a3d2e1f0',
    countInStock: 8,
    category: 'monitors'
  },
  {
    name: 'Ergo Mechanical Keyboard',
    description: 'Split mechanical keyboard with hot-swappable switches and ergonomic layout.',
    price: 119.5,
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=5f2d2e3c4b1a6c7d8e9f0a1b2c3d4e5f',
    countInStock: 18,
    category: 'keyboards'
  },
  {
    name: 'Compact Drone',
    description: 'Lightweight drone with 4K camera, 30 min flight time and smart follow modes.',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c4d5e6f7g8h9i0j',
    countInStock: 5,
    category: 'drones'
  },
  {
    name: 'Portable Espresso Maker',
    description: 'Handheld espresso maker for travel — makes a great espresso shot on the go.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=abcdef1234567890abcdef1234567890',
    countInStock: 32,
    category: 'kitchen'
  }
];

const run = async () => {
  await connectDB();
  try {
    await Product.deleteMany({});
    const created = await Product.insertMany(products);
    console.log(`Inserted ${created.length} products`);
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
};

run();
