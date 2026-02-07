const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');
const User = require('../models/User');
const Listing = require('../models/Listing');
const GarbageReport = require('../models/GarbageReport');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('📦 Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Listing.deleteMany({});
    await GarbageReport.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create users
    const hashedPassword = await bcrypt.hash('password123', 10);

    const fisher1 = await User.create({
      name: 'Ravi Kumar',
      email: 'fisher@demo.com',
      password: hashedPassword,
      role: 'fisher',
      sustainabilityScore: 85,
      points: 420
    });

    const fisher2 = await User.create({
      name: 'Priya Sharma',
      email: 'fisher2@demo.com',
      password: hashedPassword,
      role: 'fisher',
      sustainabilityScore: 72,
      points: 310
    });

    const buyer = await User.create({
      name: 'Amit Patel',
      email: 'buyer@demo.com',
      password: hashedPassword,
      role: 'buyer',
      sustainabilityScore: 45,
      points: 150
    });

    const official = await User.create({
      name: 'Dr. Meera Nair',
      email: 'official@demo.com',
      password: hashedPassword,
      role: 'official',
      sustainabilityScore: 95,
      points: 580
    });

    console.log('👥 Created demo users');

    // Create listings
    const listings = await Listing.create([
      {
        seller: fisher1._id,
        species: 'Tuna',
        quantity: 50,
        price: 800,
        description: 'Fresh yellowfin tuna caught using sustainable line fishing methods',
        status: 'available'
      },
      {
        seller: fisher1._id,
        species: 'Mackerel',
        quantity: 100,
        price: 400,
        description: 'Indian mackerel, caught in approved fishing zones',
        status: 'available'
      },
      {
        seller: fisher2._id,
        species: 'Sardines',
        quantity: 200,
        price: 200,
        description: 'Fresh sardines, perfect for local markets',
        status: 'available'
      },
      {
        seller: fisher2._id,
        species: 'Pomfret',
        quantity: 30,
        price: 1200,
        description: 'Premium white pomfret, sustainably caught',
        status: 'available'
      },
      {
        seller: fisher1._id,
        species: 'Prawns',
        quantity: 25,
        price: 1500,
        description: 'Large tiger prawns from clean coastal waters',
        status: 'available'
      }
    ]);

    console.log('🐟 Created fish listings');

    // Create garbage reports
    const reports = await GarbageReport.create([
      {
        reportedBy: buyer._id,
        location: {
          type: 'Point',
          coordinates: [72.8777, 19.0760], // Mumbai
          address: 'Juhu Beach, Mumbai'
        },
        description: 'Large amount of plastic bottles and bags near the shore',
        severity: 'high',
        status: 'pending'
      },
      {
        reportedBy: fisher1._id,
        location: {
          type: 'Point',
          coordinates: [76.2673, 9.9312], // Kochi
          address: 'Fort Kochi Beach'
        },
        description: 'Fishing nets and plastic waste accumulated',
        severity: 'medium',
        status: 'pending'
      },
      {
        reportedBy: buyer._id,
        cleanedBy: official._id,
        location: {
          type: 'Point',
          coordinates: [80.2707, 13.0827], // Chennai
          address: 'Marina Beach, Chennai'
        },
        description: 'Plastic containers and food waste',
        severity: 'medium',
        status: 'cleaned',
        cleanedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        reportedBy: fisher2._id,
        location: {
          type: 'Point',
          coordinates: [73.0297, 19.2183], // Thane
          address: 'Gorai Beach'
        },
        description: 'Medical waste and plastic debris',
        severity: 'high',
        status: 'pending'
      }
    ]);

    console.log('🗺️  Created garbage reports');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📧 Demo Accounts:');
    console.log('   Fisher: fisher@demo.com / password123');
    console.log('   Buyer: buyer@demo.com / password123');
    console.log('   Official: official@demo.com / password123');
    console.log('\n🌊 OceanLink is ready for demo!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
