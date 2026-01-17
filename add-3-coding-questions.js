// This script will add 3 coding questions for year 1 to the database.
const mongoose = require('mongoose');
const Question = require('./models/Question');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/leave_management_system';

const codingQuestions = [
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    question: 'Write a function to return the sum of two numbers.',
    problemStatement: 'Given two numbers, return their sum.',
    inputFormat: 'Two integers a and b.',
    outputFormat: 'An integer representing the sum.',
    constraints: '1 <= a, b <= 1000',
    sampleInput: '2 3',
    sampleOutput: '5',
    points: 5,
    isActive: true,
    testCases: [
      { input: '2 3', expectedOutput: '5' },
      { input: '10 20', expectedOutput: '30' }
    ]
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    question: 'Write a function to check if a number is even.',
    problemStatement: 'Given a number, check if it is even.',
    inputFormat: 'An integer n.',
    outputFormat: 'Print "Even" if the number is even, otherwise print "Odd".',
    constraints: '1 <= n <= 1000',
    sampleInput: '4',
    sampleOutput: 'Even',
    points: 5,
    isActive: true,
    testCases: [
      { input: '4', expectedOutput: 'Even' },
      { input: '7', expectedOutput: 'Odd' }
    ]
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    question: 'Write a function to reverse a string.',
    problemStatement: 'Given a string, return its reverse.',
    inputFormat: 'A string s.',
    outputFormat: 'The reversed string.',
    constraints: '1 <= length of s <= 100',
    sampleInput: 'hello',
    sampleOutput: 'olleh',
    points: 5,
    isActive: true,
    testCases: [
      { input: 'hello', expectedOutput: 'olleh' },
      { input: 'world', expectedOutput: 'dlrow' }
    ]
  }
];

async function addCodingQuestions() {
  await mongoose.connect(MONGODB_URI);
  await Question.insertMany(codingQuestions);
  console.log('3 coding questions added for year 1!');
  await mongoose.disconnect();
}

addCodingQuestions();
