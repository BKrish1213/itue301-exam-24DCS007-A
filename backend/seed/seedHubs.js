require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('../config/db');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');

const hubsData = [
  {
    name: 'Mumbai Central Hub',
    city: 'Mumbai',
    pincode: '400001',
    isOperational: true,
  },
  {
    name: 'Delhi NCR Logistics Hub',
    city: 'New Delhi',
    pincode: '110001',
    isOperational: true,
  },
  {
    name: 'Bengaluru Tech Park Hub',
    city: 'Bengaluru',
    pincode: '560001',
    isOperational: true,
  },
  {
    name: 'Chennai Port Maintenance Hub',
    city: 'Chennai',
    pincode: '600001',
    isOperational: false,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Hub.deleteMany({});
    const insertedHubs = await Hub.insertMany(hubsData);
    console.log(`[SEED] Inserted ${insertedHubs.length} hubs (1 non-operational).`);

    // Ensure a demo agent account exists for testing agent-only routes
    const agentEmail = 'agent@swiftparcel.com';
    const existingAgent = await Customer.findOne({ email: agentEmail });
    if (!existingAgent) {
      const hashedPassword = await bcrypt.hash('Agent@123', 10);
      await Customer.create({
        name: 'SwiftParcel Agent',
        email: agentEmail,
        password: hashedPassword,
        phone: '9876543210',
        role: 'agent',
      });
      console.log('[SEED] Created demo agent: agent@swiftparcel.com / Agent@123');
    } else {
      console.log('[SEED] Demo agent already exists.');
    }

    await mongoose.connection.close();
    console.log('[SEED] Done.');
    process.exit(0);
  } catch (err) {
    console.error('[SEED] Error:', err);
    process.exit(1);
  }
};

seedDatabase();
