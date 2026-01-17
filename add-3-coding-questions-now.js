const mongoose = require('mongoose');
const Question = require('./models/Question');

const codingQuestions = [
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'JavaScript',
    problemStatement: 'Write a function to reverse a string.',
    inputFormat: 'A single string s',
    outputFormat: 'Reversed string',
    constraints: '1 <= s.length <= 100',
    sampleInput: 'hello',
    sampleOutput: 'olleh',
    points: 5
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'Python',
    problemStatement: 'Write a function to return the sum of all elements in a list.',
    inputFormat: 'A list of integers',
    outputFormat: 'Sum of all elements',
    constraints: '1 <= n <= 100, 1 <= element <= 1000',
    sampleInput: '1 2 3 4 5',
    sampleOutput: '15',
    points: 5
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'Python',
    problemStatement: 'Write a function to check if a number is prime.',
    inputFormat: 'An integer n',
    outputFormat: '"Prime" or "Not Prime"',
    constraints: '1 <= n <= 1000',
    sampleInput: '7',
    sampleOutput: 'Prime',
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
