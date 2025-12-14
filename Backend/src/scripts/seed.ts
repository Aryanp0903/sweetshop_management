import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import Sweet from '../models/Sweet';

dotenv.config();

const seedDatabase = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sweetshop';
    
    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB');
    console.log(`Database: ${mongoose.connection.name}`);

    // Clear existing data
    await User.deleteMany({});
    await Sweet.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      username: 'admin',
      email: 'admin@sweetshop.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('Created admin user:', admin.email);

    // Create regular user
    const user = await User.create({
      username: 'testuser',
      email: 'user@sweetshop.com',
      password: 'user123',
      role: 'user'
    });
    console.log('Created regular user:', user.email);

    // Create sample sweets
    const sweets = await Sweet.create([
      {
        name: 'Gulab Jamun',
        category: 'Indian',
        price: 50,
        quantity: 100
      },
      {
        name: 'Rasgulla',
        category: 'Indian',
        price: 40,
        quantity: 80
      },
      {
        name: 'Jalebi',
        category: 'Indian',
        price: 60,
        quantity: 50
      },
      {
        name: 'Chocolate Cake',
        category: 'Western',
        price: 200,
        quantity: 20
      },
      {
        name: 'Red Velvet Cake',
        category: 'Western',
        price: 250,
        quantity: 15
      },
      {
        name: 'Kaju Katli',
        category: 'Indian',
        price: 80,
        quantity: 60
      },
      {
        name: 'Barfi',
        category: 'Indian',
        price: 45,
        quantity: 90
      },
      {
        name: 'Ladoo',
        category: 'Indian',
        price: 35,
        quantity: 120
      }
    ]);

    console.log(`Created ${sweets.length} sweets`);
    console.log('\nSeed data created successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin - Email: admin@sweetshop.com, Password: admin123');
    console.log('User - Email: user@sweetshop.com, Password: user123');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

