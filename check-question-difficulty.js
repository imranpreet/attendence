const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

async function checkQuestions() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/leave-management');
    console.log('✅ Connected to MongoDB\n');
    
    // Count questions by difficulty
    const easyMCQ = await Question.countDocuments({ type: 'mcq', difficulty: 'easy', isActive: true });
    const easyCoding = await Question.countDocuments({ type: 'coding', difficulty: 'easy', isActive: true });
    const mediumMCQ = await Question.countDocuments({ type: 'mcq', difficulty: 'medium', isActive: true });
    const mediumCoding = await Question.countDocuments({ type: 'coding', difficulty: 'medium', isActive: true });
    const hardMCQ = await Question.countDocuments({ type: 'mcq', difficulty: 'hard', isActive: true });
    const hardCoding = await Question.countDocuments({ type: 'coding', difficulty: 'hard', isActive: true });
    
    console.log('📊 Question Distribution by Difficulty:');
    console.log('=========================================');
    console.log('\n🟢 EASY Level (For 1st Year):');
    console.log(`   MCQ Questions: ${easyMCQ} (Need: 7)`);
    console.log(`   Coding Questions: ${easyCoding} (Need: 3)`);
    
    console.log('\n🟡 MEDIUM Level (For 2nd & 4th Year):');
    console.log(`   MCQ Questions: ${mediumMCQ} (Need: 7)`);
    console.log(`   Coding Questions: ${mediumCoding} (Need: 3)`);
    
    console.log('\n🔴 HARD Level (For 3rd Year - Not Available):');
    console.log(`   MCQ Questions: ${hardMCQ}`);
    console.log(`   Coding Questions: ${hardCoding}`);
    
    console.log('\n📋 Status:');
    if (easyMCQ >= 7 && easyCoding >= 3) {
      console.log('✅ 1st Year: Ready');
    } else {
      console.log(`❌ 1st Year: Need ${Math.max(0, 7 - easyMCQ)} more MCQ and ${Math.max(0, 3 - easyCoding)} more coding questions`);
    }
    
    if (mediumMCQ >= 7 && mediumCoding >= 3) {
      console.log('✅ 2nd/4th Year: Ready');
    } else {
      console.log(`❌ 2nd/4th Year: Need ${Math.max(0, 7 - mediumMCQ)} more MCQ and ${Math.max(0, 3 - mediumCoding)} more coding questions`);
    }
    
    console.log('⚠️  3rd Year: Not Available (By Design)\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkQuestions();
