const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

const codingQuestions = [
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Programming Basics',
    question: 'Reverse a String',
    problemStatement: 'Write a function that takes a string as input and returns the string reversed.',
    inputFormat: 'A single line containing a string.',
    outputFormat: 'A single line containing the reversed string.',
    constraints: '1 <= length of string <= 1000',
    testCases: [
      { input: 'hello', expectedOutput: 'olleh', isHidden: false },
      { input: 'world', expectedOutput: 'dlrow', isHidden: false },
      { input: 'abcd', expectedOutput: 'dcba', isHidden: true }
    ],
    points: 10,
    isActive: true
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Arrays',
    question: 'Find Sum of Array',
    problemStatement: 'Write a function that takes an array of numbers and returns their sum.',
    inputFormat: 'First line contains n (number of elements). Second line contains n space-separated integers.',
    outputFormat: 'A single integer representing the sum of all elements.',
    constraints: '1 <= n <= 100\n-1000 <= array[i] <= 1000',
    testCases: [
      { input: '5\n1 2 3 4 5', expectedOutput: '15', isHidden: false },
      { input: '3\n10 20 30', expectedOutput: '60', isHidden: false },
      { input: '4\n-5 5 -10 10', expectedOutput: '0', isHidden: true }
    ],
    points: 10,
    isActive: true
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Logic',
    question: 'Check Palindrome',
    problemStatement: 'Write a function to check if a given string is a palindrome. A palindrome reads the same backward as forward.',
    inputFormat: 'A single line containing a string.',
    outputFormat: 'Print "Yes" if the string is a palindrome, otherwise print "No".',
    constraints: '1 <= length of string <= 1000\nString contains only lowercase letters',
    testCases: [
      { input: 'racecar', expectedOutput: 'Yes', isHidden: false },
      { input: 'hello', expectedOutput: 'No', isHidden: false },
      { input: 'madam', expectedOutput: 'Yes', isHidden: true }
    ],
    points: 15,
    isActive: true
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Math',
    question: 'Even or Odd',
    problemStatement: 'Write a function that takes an integer and determines if it is even or odd.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Even" if n is even, otherwise print "Odd".',
    constraints: '-1000 <= n <= 1000',
    testCases: [
      { input: '4', expectedOutput: 'Even', isHidden: false },
      { input: '7', expectedOutput: 'Odd', isHidden: false },
      { input: '0', expectedOutput: 'Even', isHidden: true }
    ],
    points: 5,
    isActive: true
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Loops',
    question: 'Factorial of a Number',
    problemStatement: 'Write a function to calculate the factorial of a given non-negative integer n.',
    inputFormat: 'A single integer n.',
    outputFormat: 'A single integer representing n! (factorial of n).',
    constraints: '0 <= n <= 12',
    testCases: [
      { input: '5', expectedOutput: '120', isHidden: false },
      { input: '3', expectedOutput: '6', isHidden: false },
      { input: '0', expectedOutput: '1', isHidden: true },
      { input: '7', expectedOutput: '5040', isHidden: true }
    ],
    points: 15,
    isActive: true
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Arrays',
    question: 'Find Maximum in Array',
    problemStatement: 'Write a function that takes an array of integers and returns the maximum element.',
    inputFormat: 'First line contains n (number of elements). Second line contains n space-separated integers.',
    outputFormat: 'A single integer representing the maximum element.',
    constraints: '1 <= n <= 100\n-1000 <= array[i] <= 1000',
    testCases: [
      { input: '5\n1 5 3 9 2', expectedOutput: '9', isHidden: false },
      { input: '3\n-1 -5 -3', expectedOutput: '-1', isHidden: false },
      { input: '4\n100 200 50 150', expectedOutput: '200', isHidden: true }
    ],
    points: 10,
    isActive: true
  }
];

async function addCodingQuestions() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_system');
    console.log('Connected to MongoDB');

    // Check existing coding questions
    const existingCount = await Question.countDocuments({ type: 'coding' });
    console.log(`Existing coding questions: ${existingCount}`);

    if (existingCount >= 3) {
      console.log('Sufficient coding questions already exist!');
      process.exit(0);
    }

    // Add coding questions
    for (const question of codingQuestions) {
      await Question.create(question);
      console.log(`Added: ${question.question}`);
    }

    console.log('\n✅ Successfully added all coding questions!');
    
    const totalCoding = await Question.countDocuments({ type: 'coding' });
    const totalMCQ = await Question.countDocuments({ type: 'mcq' });
    
    console.log(`\nTotal Questions in Database:`);
    console.log(`- MCQ Questions: ${totalMCQ}`);
    console.log(`- Coding Questions: ${totalCoding}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error adding coding questions:', error);
    process.exit(1);
  }
}

addCodingQuestions();
