// This script will replace all 1st year coding questions with the three user-specified questions.
const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

const coding = [
  {
    year: 1,
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    question: 'Write a function that takes a string as input and returns the number of vowels (a, e, i, o, u) present in the string.',
    problemStatement: 'Write a function that takes a string as input and returns the number of vowels (a, e, i, o, u) present in the string.',
    sampleInput: 'hello',
    sampleOutput: '2',
    isActive: true
  },
  {
    year: 1,
    type: 'coding',
    category: 'programming',
    difficulty: 'medium',
    question: 'Write a program that checks whether a given number is a prime number or not.',
    problemStatement: 'Write a program that checks whether a given number is a prime number or not.',
    sampleInput: '7',
    sampleOutput: 'Prime',
    isActive: true
  },
  {
    year: 1,
    type: 'coding',
    category: 'programming',
    difficulty: 'medium',
    question: 'Create a program where a button is displayed on a webpage, and every time the button is clicked, the text “Button Clicked” should appear below it with the total number of clicks.',
    problemStatement: 'Create a program where a button is displayed on a webpage, and every time the button is clicked, the text “Button Clicked” should appear below it with the total number of clicks.',
    sampleInput: '',
    sampleOutput: '',
    isActive: true
  }
];

async function replaceQuestions() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/attendence');
  await Question.deleteMany({ year: 1, type: 'coding' });
  await Question.insertMany(coding);
  console.log('Replaced 1st year coding questions with user-specified questions.');
  await mongoose.disconnect();
}

replaceQuestions();
