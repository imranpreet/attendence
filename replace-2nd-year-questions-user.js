// This script will replace all 2nd year MCQ and coding questions with the user-specified ones.
const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

const mcqs = [
  {
    year: 2,
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    question: 'What is the output of the following code?\n\nconsole.log(typeof NaN);',
    options: [
      { text: 'number', isCorrect: true },
      { text: 'NaN', isCorrect: false },
      { text: 'undefined', isCorrect: false },
      { text: 'object', isCorrect: false }
    ],
    correctAnswer: 'number',
    isActive: true
  },
  {
    year: 2,
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    question: 'Which of the following is used to create a deep copy of an object?',
    options: [
      { text: 'Object.assign()', isCorrect: false },
      { text: 'Spread operator {...obj}', isCorrect: false },
      { text: 'JSON.parse(JSON.stringify(obj))', isCorrect: true },
      { text: 'Object.freeze()', isCorrect: false }
    ],
    correctAnswer: 'JSON.parse(JSON.stringify(obj))',
    isActive: true
  },
  {
    year: 2,
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    question: 'What will be the output?\n\nconsole.log(0 == false);\nconsole.log(0 === false);',
    options: [
      { text: 'true true', isCorrect: false },
      { text: 'false false', isCorrect: false },
      { text: 'true false', isCorrect: true },
      { text: 'false true', isCorrect: false }
    ],
    correctAnswer: 'true false',
    isActive: true
  },
  {
    year: 2,
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    question: "What is the output of:\n\nprint(type([]))",
    options: [
      { text: "<class 'array'>", isCorrect: false },
      { text: "<class 'list'>", isCorrect: true },
      { text: "<class 'tuple'>", isCorrect: false },
      { text: "<class 'dict'>", isCorrect: false }
    ],
    correctAnswer: "<class 'list'>",
    isActive: true
  },
  {
    year: 2,
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    question: 'Which Python data structure does not allow duplicate values?',
    options: [
      { text: 'List', isCorrect: false },
      { text: 'Tuple', isCorrect: false },
      { text: 'Dictionary', isCorrect: false },
      { text: 'Set', isCorrect: true }
    ],
    correctAnswer: 'Set',
    isActive: true
  },
  {
    year: 2,
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    question: 'What will be the output?\n\nx = [1, 2, 3]\nprint(x * 2)',
    options: [
      { text: '[2, 4, 6]', isCorrect: false },
      { text: '[1, 2, 3, 1, 2, 3]', isCorrect: true },
      { text: 'Error', isCorrect: false },
      { text: '[1, 2, 3, 2]', isCorrect: false }
    ],
    correctAnswer: '[1, 2, 3, 1, 2, 3]',
    isActive: true
  },
  {
    year: 2,
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    question: 'Which of the following statements about tuple is TRUE?',
    options: [
      { text: 'Tuples are mutable', isCorrect: false },
      { text: 'Tuples allow item assignment', isCorrect: false },
      { text: 'Tuples are immutable', isCorrect: true },
      { text: 'Tuples can be modified after creation', isCorrect: false }
    ],
    correctAnswer: 'Tuples are immutable',
    isActive: true
  }
];

const coding = [
  {
    year: 2,
    type: 'coding',
    category: 'programming',
    difficulty: 'hard',
    question: 'Write a function that takes a string as input and returns the number of vowels (a, e, i, o, u) present in the string.',
    problemStatement: 'Write a function that takes a string as input and returns the number of vowels (a, e, i, o, u) present in the string.',
    sampleInput: 'hello',
    sampleOutput: '2',
    isActive: true
  },
  {
    year: 2,
    type: 'coding',
    category: 'programming',
    difficulty: 'hard',
    question: 'Write a program that checks whether a given number is a prime number or not.',
    problemStatement: 'Write a program that checks whether a given number is a prime number or not.',
    sampleInput: '7',
    sampleOutput: 'Prime',
    isActive: true
  },
  {
    year: 2,
    type: 'coding',
    category: 'programming',
    difficulty: 'hard',
    question: 'Create a program where a button is displayed on a webpage, and every time the button is clicked, the text “Button Clicked” should appear below it with the total number of clicks.',
    problemStatement: 'Create a program where a button is displayed on a webpage, and every time the button is clicked, the text “Button Clicked” should appear below it with the total number of clicks.',
    sampleInput: '',
    sampleOutput: '',
    isActive: true
  }
];

async function replaceQuestions() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/attendence');
  await Question.deleteMany({ year: 2 });
  await Question.insertMany([...mcqs, ...coding]);
  console.log('Replaced 2nd year MCQ and coding questions with user-specified questions.');
  await mongoose.disconnect();
}

replaceQuestions();
