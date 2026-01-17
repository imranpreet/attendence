// Script to delete all eligibility tests for a user (or all users)
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const EligibilityTest = require('./models/EligibilityTest');

dotenv.config();

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  // Remove ALL eligibility tests (for a clean slate)
  const result = await EligibilityTest.deleteMany({});
  console.log('Deleted eligibility tests:', result.deletedCount);
  mongoose.disconnect();
}

main();
