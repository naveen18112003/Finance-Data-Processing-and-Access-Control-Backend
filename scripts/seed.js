const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('../src/modules/user/user.model');
const FinanceRecord = require('../src/modules/finance/finance.model');
const { ROLES, RECORD_TYPES } = require('../src/constants/roles');

const seedData = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/finance_dashboard';
    await mongoose.connect(mongoURI);
    console.log('MongoDB Connected to seed data');

    await User.deleteMany();
    await FinanceRecord.deleteMany();

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();

    const password = 'Admin@123';

    const admin = await User.create({
      name: 'Super Admin',
      email: 'admin@example.com',
      password: password,
      role: ROLES.ADMIN
    });

    const analyst = await User.create({
      name: 'Finance Analyst',
      email: 'analyst@example.com',
      password: password,
      role: ROLES.ANALYST
    });

    const viewer = await User.create({
      name: 'Guest Viewer',
      email: 'viewer@example.com',
      password: password,
      role: ROLES.VIEWER
    });

    console.log('Users created successfully!');

    // Seed dummy finance data
    const records = [
      { amount: 5000, type: RECORD_TYPES.INCOME, category: 'Salary', createdBy: admin._id, date: new Date(currentYear, currentMonth, 1) },
      { amount: 1500, type: RECORD_TYPES.INCOME, category: 'Freelance', createdBy: admin._id, date: new Date(currentYear, currentMonth, 5) },
      { amount: 200, type: RECORD_TYPES.EXPENSE, category: 'Utilities', createdBy: admin._id, date: new Date(currentYear, currentMonth, 10) },
      { amount: 80, type: RECORD_TYPES.EXPENSE, category: 'Groceries', createdBy: admin._id, date: new Date(currentYear, currentMonth, 12) },
      { amount: 500, type: RECORD_TYPES.EXPENSE, category: 'Rent', createdBy: admin._id, date: new Date(currentYear, currentMonth, 15) },
      { amount: 300, type: RECORD_TYPES.INCOME, category: 'Investment', createdBy: admin._id, date: new Date(currentYear, currentMonth, 20) },
      { amount: 50, type: RECORD_TYPES.EXPENSE, category: 'Entertainment', createdBy: admin._id, date: new Date(currentYear, currentMonth, 22) },
    ];

    await FinanceRecord.insertMany(records);
    console.log('Finance records seeded successfully!');

    console.log('');
    console.log('Credentials for testing:');
    console.log('Admin Email: admin@example.com | Pass: Admin@123');
    console.log('Analyst Email: analyst@example.com | Pass: Admin@123');
    console.log('Viewer Email: viewer@example.com | Pass: Admin@123');
    
    process.exit();
  } catch (error) {
    console.error('Seed Data Error: ', error);
    process.exit(1);
  }
};

seedData();