// This script will add only the provided JavaScript and Python MCQ questions to the database.
const mongoose = require('mongoose');
const Question = require('./models/Question');

const questions = [
  // JavaScript Questions
  {
    type: 'mcq',
    subject: 'JavaScript',
    question: 'Which of the following is a correct way to write a function in JavaScript?',
    options: [
      { text: 'function myFunc() {}', isCorrect: true },
      { text: 'def myFunc() {}', isCorrect: false },
      { text: 'func myFunc() {}', isCorrect: false },
      { text: 'function:myFunc() {}', isCorrect: false }
    ],
    correctAnswer: 'function myFunc() {}',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'JavaScript',
    question: 'How do you write a comment in JavaScript?',
    options: [
      { text: '// This is a comment', isCorrect: true },
      { text: '# This is a comment', isCorrect: false },
      { text: '<!-- This is a comment -->', isCorrect: false },
      { text: '/* This is a comment */', isCorrect: false }
    ],
    correctAnswer: '// This is a comment',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'JavaScript',
    question: 'Which array method returns the first element that passes a test?',
    options: [
      { text: 'find()', isCorrect: true },
      { text: 'filter()', isCorrect: false },
      { text: 'map()', isCorrect: false },
      { text: 'forEach()', isCorrect: false }
    ],
    correctAnswer: 'find()',
    points: 1
  },
  // Python Questions
  {
    type: 'mcq',
    subject: 'Python',
    question: 'How do you start a comment in Python?',
    options: [
      { text: '# This is a comment', isCorrect: true },
      { text: '// This is a comment', isCorrect: false },
      { text: '-- This is a comment', isCorrect: false },
      { text: '/* This is a comment */', isCorrect: false }
    ],
    correctAnswer: '# This is a comment',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'Python',
    question: 'Which of the following is used to define a block of code in Python?',
    options: [
      { text: 'Curly braces {}', isCorrect: false },
      { text: 'Parentheses ()', isCorrect: false },
      { text: 'Indentation', isCorrect: true },
      { text: 'Quotation marks', isCorrect: false }
    ],
    correctAnswer: 'Indentation',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'Python',
    question: 'What is the output of print(2 ** 3) in Python?',
    options: [
      { text: '6', isCorrect: false },
      { text: '8', isCorrect: true },
      { text: '9', isCorrect: false },
      { text: '5', isCorrect: false }
    ],
    correctAnswer: '8',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'Python',
    question: 'Which of the following is a valid variable name in Python?',
    options: [
      { text: '2variable', isCorrect: false },
      { text: 'variable_2', isCorrect: true },
      { text: 'variable-2', isCorrect: false },
      { text: 'variable 2', isCorrect: false }
    ],
    correctAnswer: 'variable_2',
    points: 1
  }
];

async function addQuestions() {
  await mongoose.connect('mongodb://localhost:27017/attendence');
  await Question.deleteMany({ type: 'mcq' }); // Remove old MCQs
  await Question.insertMany(questions);
  console.log('Added only JS and Python MCQ questions!');
  await mongoose.disconnect();
}

addQuestions();
