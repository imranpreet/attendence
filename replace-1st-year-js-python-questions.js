const mongoose = require('mongoose');
const Question = require('./models/Question');

const questions = [
  // JavaScript MCQ
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'JavaScript',
    question: 'What is the correct syntax to print a message in the console in JavaScript?',
    options: [
      { text: 'console.log("Hello World")', isCorrect: true },
      { text: 'print("Hello World")', isCorrect: false },
      { text: 'echo("Hello World")', isCorrect: false },
      { text: 'printf("Hello World")', isCorrect: false }
    ],
    correctAnswer: 'console.log("Hello World")',
    points: 1
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'JavaScript',
    question: 'Which company developed JavaScript?',
    options: [
      { text: 'Netscape', isCorrect: true },
      { text: 'Microsoft', isCorrect: false },
      { text: 'Google', isCorrect: false },
      { text: 'Apple', isCorrect: false }
    ],
    correctAnswer: 'Netscape',
    points: 1
  },
  // Python MCQ
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'Python',
    question: 'What is the output of print(2 ** 3) in Python?',
    options: [
      { text: '8', isCorrect: true },
      { text: '6', isCorrect: false },
      { text: '9', isCorrect: false },
      { text: '5', isCorrect: false }
    ],
    correctAnswer: '8',
    points: 1
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'Python',
    question: 'Who developed Python Programming Language?',
    options: [
      { text: 'Guido van Rossum', isCorrect: true },
      { text: 'Dennis Ritchie', isCorrect: false },
      { text: 'Bjarne Stroustrup', isCorrect: false },
      { text: 'James Gosling', isCorrect: false }
    ],
    correctAnswer: 'Guido van Rossum',
    points: 1
  },
  // JavaScript Coding
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'JavaScript',
    problemStatement: 'Write a function to return the sum of two numbers.',
    inputFormat: 'Two integers a and b',
    outputFormat: 'Sum of a and b',
    constraints: '1 <= a, b <= 1000',
    sampleInput: '2 3',
    sampleOutput: '5',
    points: 5
  },
  // Python Coding
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'Python',
    problemStatement: 'Write a function to check if a number is even or odd.',
    inputFormat: 'An integer n',
    outputFormat: '"Even" or "Odd"',
    constraints: '1 <= n <= 1000',
    sampleInput: '4',
    sampleOutput: 'Even',
    points: 5
  },
  // Python Coding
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

async function replaceQuestions() {
  await mongoose.connect('mongodb://localhost:27017/leave_management_system');
  await Question.deleteMany({ year: 1 });
  await Question.insertMany(questions);
  console.log('Replaced with only JavaScript and Python MCQ and 3 coding questions for 1st year!');
  await mongoose.disconnect();
}

replaceQuestions();
