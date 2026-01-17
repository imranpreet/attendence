// Seeder: Adds MCQ and Coding questions for both 1st and 2nd year, with easy and hard difficulty
const mongoose = require('mongoose');
const Question = require('./models/Question');

const MONGO_URI = 'mongodb://localhost:27017/attendence';

const questions = [
  // 1st Year - Easy MCQ
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'JavaScript',
    question: 'What is the output of console.log(typeof null)?',
    options: [
      { text: 'object', isCorrect: true },
      { text: 'null', isCorrect: false },
      { text: 'undefined', isCorrect: false },
      { text: 'number', isCorrect: false }
    ],
    correctAnswer: 'object',
    points: 1
  },
  // 1st Year - Easy Coding
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'Python',
    question: 'Write a Python program to print Hello World.',
    problemStatement: 'Print Hello World to the console.',
    sampleSolution: 'print("Hello World")',
    points: 2
  },
  // 2nd Year - Hard MCQ
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    year: 2,
    subject: 'JavaScript',
    question: 'Which of the following is a closure in JavaScript?',
    options: [
      { text: 'A function having access to its own scope only', isCorrect: false },
      { text: 'A function having access to the parent scope, even after the parent function has closed', isCorrect: true },
      { text: 'A function with no parameters', isCorrect: false },
      { text: 'A function that returns another function', isCorrect: false }
    ],
    correctAnswer: 'A function having access to the parent scope, even after the parent function has closed',
    points: 2
  },
  // 2nd Year - Hard Coding
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'hard',
    year: 2,
    subject: 'Python',
    question: 'Write a Python function to check if a string is a palindrome.',
    problemStatement: 'Check if a given string is a palindrome.',
    sampleSolution: 'def is_palindrome(s):\n    return s == s[::-1]'
    ,
    points: 3
  }
];

async function seedQuestions() {
  await mongoose.connect(MONGO_URI);
  await Question.deleteMany({});
  await Question.insertMany(questions);
  console.log('Seeded questions for both years and difficulties!');
  await mongoose.disconnect();
}

seedQuestions().catch(err => {
  console.error('Seeder error:', err);
  process.exit(1);
});
