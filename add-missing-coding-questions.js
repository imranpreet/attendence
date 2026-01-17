const mongoose = require('mongoose');
require('dotenv').config();
const Question = require('./models/Question');

const newCodingQuestions = [
  // Easy coding questions for 1st year (adding 2 more)
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    subject: 'JavaScript',
    question: 'Write a JavaScript function called "addNumbers" that takes two parameters (a, b) and returns their sum.',
    testCases: [
      { input: 'addNumbers(5, 3)', expectedOutput: '8' },
      { input: 'addNumbers(10, 20)', expectedOutput: '30' },
      { input: 'addNumbers(-5, 5)', expectedOutput: '0' },
      { input: 'addNumbers(0, 0)', expectedOutput: '0' }
    ],
    sampleSolution: `function addNumbers(a, b) {
  return a + b;
}`,
    points: 20,
    isActive: true
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Python',
    question: 'Write a Python function called "is_even" that takes a number as parameter and returns True if the number is even, False otherwise.',
    testCases: [
      { input: 'is_even(4)', expectedOutput: 'True' },
      { input: 'is_even(7)', expectedOutput: 'False' },
      { input: 'is_even(0)', expectedOutput: 'True' },
      { input: 'is_even(-2)', expectedOutput: 'True' }
    ],
    sampleSolution: `def is_even(num):
    return num % 2 == 0`,
    points: 20,
    isActive: true
  },
  // Medium coding question for 2nd/4th year (adding 1 more)
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'medium',
    subject: 'JavaScript',
    question: 'Write a JavaScript function called "removeDuplicates" that takes an array as parameter and returns a new array with all duplicate values removed.',
    testCases: [
      { input: 'removeDuplicates([1, 2, 2, 3, 4, 4, 5])', expectedOutput: '[1, 2, 3, 4, 5]' },
      { input: 'removeDuplicates([1, 1, 1, 1])', expectedOutput: '[1]' },
      { input: 'removeDuplicates([1, 2, 3])', expectedOutput: '[1, 2, 3]' },
      { input: 'removeDuplicates([])', expectedOutput: '[]' }
    ],
    sampleSolution: `function removeDuplicates(arr) {
  return [...new Set(arr)];
}`,
    points: 25,
    isActive: true
  }
];

async function addMissingCodingQuestions() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_system');
    console.log('✅ Connected to MongoDB\n');

    // Add new coding questions
    let added = 0;
    for (const question of newCodingQuestions) {
      await Question.create(question);
      added++;
      console.log(`✅ Added: [${question.difficulty.toUpperCase()}] ${question.subject} - ${question.question.substring(0, 50)}...`);
    }

    console.log(`\n✅ Successfully added ${added} coding questions!`);
    
    // Check distribution now
    console.log('\n📊 Updated Question Distribution:');
    console.log('=========================================\n');

    const easyMCQ = await Question.countDocuments({ type: 'mcq', difficulty: 'easy', isActive: true });
    const easyCoding = await Question.countDocuments({ type: 'coding', difficulty: 'easy', isActive: true });
    console.log('🟢 EASY Level (For 1st Year):');
    console.log(`   MCQ Questions: ${easyMCQ} (Need: 7)`);
    console.log(`   Coding Questions: ${easyCoding} (Need: 3)`);
    
    const mediumMCQ = await Question.countDocuments({ type: 'mcq', difficulty: 'medium', isActive: true });
    const mediumCoding = await Question.countDocuments({ type: 'coding', difficulty: 'medium', isActive: true });
    console.log('\n🟡 MEDIUM Level (For 2nd & 4th Year):');
    console.log(`   MCQ Questions: ${mediumMCQ} (Need: 7)`);
    console.log(`   Coding Questions: ${mediumCoding} (Need: 3)`);
    
    const hardMCQ = await Question.countDocuments({ type: 'mcq', difficulty: 'hard', isActive: true });
    const hardCoding = await Question.countDocuments({ type: 'coding', difficulty: 'hard', isActive: true });
    console.log('\n🔴 HARD Level (For 3rd Year - Not Available):');
    console.log(`   MCQ Questions: ${hardMCQ}`);
    console.log(`   Coding Questions: ${hardCoding}`);

    console.log('\n📋 Status:');
    const easyStatus = (easyMCQ >= 7 && easyCoding >= 3) ? '✅' : '❌';
    const mediumStatus = (mediumMCQ >= 7 && mediumCoding >= 3) ? '✅' : '❌';
    console.log(`${easyStatus} 1st Year: ${easyMCQ >= 7 ? 'Ready' : 'Need more MCQ'} & ${easyCoding >= 3 ? 'Ready' : 'Need more coding'}`);
    console.log(`${mediumStatus} 2nd/4th Year: ${mediumMCQ >= 7 ? 'Ready' : 'Need more MCQ'} & ${mediumCoding >= 3 ? 'Ready' : 'Need more coding'}`);
    console.log('⚠️  3rd Year: Not Available (By Design)');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

addMissingCodingQuestions();
