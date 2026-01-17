const mongoose = require('mongoose');
const EligibilityTest = require('./models/EligibilityTest');
require('dotenv').config();

async function clearActiveTests() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_system');
    console.log('Connected to MongoDB');

    // Delete all in-progress tests
    const result = await EligibilityTest.deleteMany({ 
      status: 'in-progress' 
    });

    console.log(`✅ Deleted ${result.deletedCount} active tests`);
    
    // Optional: Also clear all old tests for fresh start
    const allTests = await EligibilityTest.find({});
    console.log(`\nTotal tests in database: ${allTests.length}`);
    
    const byStatus = {};
    allTests.forEach(test => {
      byStatus[test.status] = (byStatus[test.status] || 0) + 1;
    });
    
    console.log('Tests by status:', byStatus);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

clearActiveTests();
