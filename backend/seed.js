/**
 * @file seed.js
 * @description Seed script to create initial admin user and sample data.
 * Run with: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
const User = require('./src/models/User');

try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {}

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/liftlink');
    console.log('MongoDB connected');

    // Create admin user
    const existingAdmin = await User.findOne({ email: 'admin@liftlink.com' });
    if (existingAdmin) {
      existingAdmin.role = 'admin';
      existingAdmin.isActive = true;
      await existingAdmin.save();
      console.log('✅ Existing user promoted to admin: admin@liftlink.com');
    } else {
      await User.create({
        name: 'Platform Admin',
        email: 'admin@liftlink.com',
        password: 'admin123',
        role: 'admin',
        isActive: true,
      });
      console.log('✅ Admin user created: admin@liftlink.com / admin123');
    }

    // Create demo gym owner
    const existingOwner = await User.findOne({ email: 'owner@liftlink.com' });
    if (!existingOwner) {
      await User.create({
        name: 'Demo Gym Owner',
        email: 'owner@liftlink.com',
        password: 'owner123',
        role: 'gymOwner',
        isActive: true,
      });
      console.log('✅ Gym owner created: owner@liftlink.com / owner123');
    } else {
      console.log('ℹ️  Gym owner already exists');
    }

    // Create demo user
    const existingUser = await User.findOne({ email: 'user@liftlink.com' });
    if (!existingUser) {
      await User.create({
        name: 'Demo User',
        email: 'user@liftlink.com',
        password: 'user123',
        role: 'user',
        isActive: true,
        fitnessLevel: 'intermediate',
        fitnessGoals: ['Weight Loss', 'Build Strength'],
      });
      console.log('✅ Demo user created: user@liftlink.com / user123');
    } else {
      console.log('ℹ️  Demo user already exists');
    }

    console.log('\n🎉 Seed complete!');
    console.log('📧 Admin:     admin@liftlink.com / admin123');
    console.log('📧 Gym Owner: owner@liftlink.com / owner123');
    console.log('📧 User:      user@liftlink.com / user123');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
