const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

async function checkQuestions() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_system');
    console.log('Connected to MongoDB\n');

    const mcqCount = await Question.countDocuments({ type: 'mcq', isActive: true });
    const codingCount = await Question.countDocuments({ type: 'coding', isActive: true });
    
    console.log('📊 Question Inventory:');
    console.log('=====================');
    console.log(`MCQ Questions (active): ${mcqCount}`);
    console.log(`Coding Questions (active): ${codingCount}`);
    
    console.log('\n📋 Requirements:');
    console.log('================');
    console.log(`Need: 7 MCQ questions - ${mcqCount >= 7 ? '✅' : '❌ NOT ENOUGH'}`);
    console.log(`Need: 3 Coding questions - ${codingCount >= 3 ? '✅' : '❌ NOT ENOUGH'}`);
    
    if (mcqCount < 7) {
      console.log(`\n⚠️  Missing ${7 - mcqCount} MCQ questions`);
      console.log('Run: node seeder.js OR node quick-seed.js');
    }
    
    if (codingCount < 3) {
      console.log(`\n⚠️  Missing ${3 - codingCount} Coding questions`);
      console.log('Run: node add-coding-questions.js');
    }
    
    if (mcqCount >= 7 && codingCount >= 3) {
      console.log('\n✅ All questions available! Ready to start test!');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkQuestions();
