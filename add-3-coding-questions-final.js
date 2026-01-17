const mongoose = require('mongoose');
const Question = require('./models/Question');

const codingQuestions = [
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'JavaScript',
    problemStatement: 'Write a function to find the maximum of two numbers.',
    inputFormat: 'Two integers a and b',
    outputFormat: 'Maximum of a and b',
    constraints: '1 <= a, b <= 1000',
    sampleInput: '5 9',
    sampleOutput: '9',
    points: 5
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'Python',
    problemStatement: 'Write a function to check if a string is a palindrome.',
    inputFormat: 'A single string s',
    outputFormat: '"Palindrome" or "Not Palindrome"',
    constraints: '1 <= s.length <= 100',
    sampleInput: 'madam',
    sampleOutput: 'Palindrome',
    points: 5
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'Python',
    problemStatement: 'Write a function to return the factorial of a number.',
    inputFormat: 'An integer n',
    outputFormat: 'Factorial of n',
    constraints: '1 <= n <= 10',
    sampleInput: '5',
    sampleOutput: '120',
    points: 5
  }
];

async function addCodingQuestions() {
  await mongoose.connect('mongodb://localhost:27017/leave_management_system');
  await Question.insertMany(codingQuestions);
  console.log('3 coding questions for 1st year added!');
  await mongoose.disconnect();
}

addCodingQuestions();
