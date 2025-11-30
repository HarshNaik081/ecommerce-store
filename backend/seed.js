import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import User from './models/User.js';

dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal clear sound quality.',
    price: 2999,
    category: 'Electronics',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    rating: 4.5,
  },
  {
    name: 'Smart Watch Pro',
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications.',
    price: 4999,
    category: 'Electronics',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    rating: 4.7,
  },
  {
    name: 'Laptop Backpack',
    description: 'Durable and spacious laptop backpack with multiple compartments and water-resistant material.',
    price: 1499,
    category: 'Accessories',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
    rating: 4.3,
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking and long battery life.',
    price: 799,
    category: 'Electronics',
    stock: 80,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop',
    rating: 4.4,
  },
  {
    name: 'USB-C Hub',
    description: 'Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader.',
    price: 1299,
    category: 'Accessories',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop',
    rating: 4.2,
  },
  {
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical gaming keyboard with customizable keys and premium switches.',
    price: 3499,
    category: 'Electronics',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop',
    rating: 4.8,
  },
  {
    name: 'Portable Charger 20000mAh',
    description: 'High-capacity portable power bank with fast charging support for multiple devices.',
    price: 1999,
    category: 'Electronics',
    stock: 70,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300&h=300&fit=crop',
    rating: 4.6,
  },
  {
    name: 'Webcam HD 1080p',
    description: 'High-definition webcam perfect for video calls and streaming with auto-focus.',
    price: 2499,
    category: 'Electronics',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop',
    rating: 4.4,
  },
  {
    name: 'Phone Stand Adjustable',
    description: 'Universal adjustable phone stand for desk, compatible with all smartphones.',
    price: 499,
    category: 'Accessories',
    stock: 150,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300&h=300&fit=crop',
    rating: 4.1,
  },
  {
    name: 'Bluetooth Speaker Waterproof',
    description: 'Portable waterproof Bluetooth speaker with 360° sound and 12-hour battery.',
    price: 1799,
    category: 'Electronics',
    stock: 55,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop',
    rating: 4.5,
  },
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✓ MongoDB Connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('✓ Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✓ Added ${products.length} sample products`);

    // Create an admin user if it doesn't exist
    const adminExists = await User.findOne({ email: 'admin@shopsphere.com' });
    if (!adminExists) {
      const admin = new User({
        name: 'Admin User',
        email: 'admin@shopsphere.com',
        password: 'admin123',
        role: 'admin',
      });
      await admin.save();
      console.log('✓ Created admin user (email: admin@shopsphere.com, password: admin123)');
    }

    // Create a test user if it doesn't exist
    const userExists = await User.findOne({ email: 'user@test.com' });
    if (!userExists) {
      const user = new User({
        name: 'Test User',
        email: 'user@test.com',
        password: 'test123',
        role: 'user',
      });
      await user.save();
      console.log('✓ Created test user (email: user@test.com, password: test123)');
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('   Admin: admin@shopsphere.com / admin123');
    console.log('   User:  user@test.com / test123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
