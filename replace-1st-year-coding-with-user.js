// This script will replace all 1st year coding questions with the three user-specified questions.
const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

const questions = [
  {
    year: 1,
    type: 'coding',
    isActive: true,
    question: 'Reverse a String',
    description: 'Write a function that takes a string as input and returns the reversed string.',
    difficulty: 'Easy',
    topics: ['String'],
    sampleInput: 'hello',
    sampleOutput: 'olleh',
    // Add more fields as per your schema if needed
  },
  {
    year: 1,
    type: 'coding',
    isActive: true,
    question: 'Find the Largest Number in an Array',
    description: 'Write a function that finds the largest number in a given array of integers.',
    difficulty: 'Medium',
    topics: ['Array', 'Logic'],
    sampleInput: '[1, 5, 2, 9, 3]',
    sampleOutput: '9',
  },
  {
    year: 1,
    type: 'coding',
    isActive: true,
    question: 'Button Click Counter (JavaScript + HTML)',
    description: 'Create a button on a webpage. Each time the button is clicked, the counter value should increase by 1 and be displayed on the screen.',
    difficulty: 'Medium',
    topics: ['Web', 'JavaScript', 'HTML'],
    sampleInput: '',
    sampleOutput: '',
  },
];

async function replaceQuestions() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/attendence');
  await Question.deleteMany({ year: 1, type: 'coding' });
  await Question.insertMany(questions);
  console.log('Replaced 1st year coding questions with user-specified questions.');
  await mongoose.disconnect();
}

replaceQuestions();
