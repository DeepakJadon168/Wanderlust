require('dotenv').config();
const mongoose = require('mongoose');

const dbUrl = process.env.ATLASDB_URL;

console.log('Testing MongoDB connection...');
console.log('Database URL:', dbUrl.substring(0, 30) + '...');

async function testConnection() {
  try {
    await mongoose.connect(dbUrl, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    console.log('✓ Successfully connected to MongoDB!');
    await mongoose.connection.close();
    console.log('✓ Connection closed');
  } catch (error) {
    console.error('✗ Connection failed!');
    console.error('Error:', error.message);
    console.error('\nTroubleshooting steps:');
    console.error('1. Check if MongoDB Atlas cluster is running (not paused)');
    console.error('2. Verify your IP is whitelisted in Network Access');
    console.error('3. Verify credentials in .env file are correct');
    console.error('4. Check if your internet connection is stable');
  }
}

testConnection();
