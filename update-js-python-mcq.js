// This script will remove all old MCQs and eligibility tests, and add only the provided JavaScript and Python MCQ questions.
const mongoose = require('mongoose');
const Question = require('./models/Question');
const EligibilityTest = require('./models/EligibilityTest');

const questions = [
  // JavaScript Questions
  {
    type: 'mcq',
    subject: 'JavaScript',
    question: 'Which of the following is a correct way to declare a variable in JavaScript?',
    options: [
      { text: 'var x = 10;', isCorrect: true },
      { text: 'variable x = 10;', isCorrect: false },
      { text: 'let x == 10;', isCorrect: false },
      { text: 'int x = 10;', isCorrect: false }
    ],
    correctAnswer: 'var x = 10;',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'JavaScript',
    question: 'Which method is used to add an element at the end of an array in JavaScript?',
    options: [
      { text: 'push()', isCorrect: true },
      { text: 'pop()', isCorrect: false },
      { text: 'shift()', isCorrect: false },
      { text: 'unshift()', isCorrect: false }
    ],
    correctAnswer: 'push()',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'JavaScript',
    question: 'What will be the output of typeof null in JavaScript?',
    options: [
      { text: 'object', isCorrect: true },
      { text: 'null', isCorrect: false },
      { text: 'undefined', isCorrect: false },
      { text: 'number', isCorrect: false }
    ],
    correctAnswer: 'object',
    points: 1
  },
  // Python Questions
  {
    type: 'mcq',
    subject: 'Python',
    question: 'Which keyword is used to define a function in Python?',
    options: [
      { text: 'def', isCorrect: true },
      { text: 'function', isCorrect: false },
      { text: 'define', isCorrect: false },
      { text: 'func', isCorrect: false }
    ],
    correctAnswer: 'def',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'Python',
    question: 'What does the len() function do in Python?',
    options: [
      { text: 'Returns the length of an object', isCorrect: true },
      { text: 'Converts an object to integer', isCorrect: false },
      { text: 'Prints the object', isCorrect: false },
      { text: 'Returns the type of an object', isCorrect: false }
    ],
    correctAnswer: 'Returns the length of an object',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'Python',
    question: 'Which operator is used for exponentiation in Python?',
    options: [
      { text: '**', isCorrect: true },
      { text: '^', isCorrect: false },
      { text: 'exp()', isCorrect: false },
      { text: 'pow', isCorrect: false }
    ],
    correctAnswer: '**',
    points: 1
  },
  {
    type: 'mcq',
    subject: 'Python',
    question: 'What is the correct syntax to create a dictionary in Python?',
    options: [
      { text: "{'name': 'John'}", isCorrect: true },
      { text: "['name': 'John']", isCorrect: false },
      { text: "('name': 'John')", isCorrect: false },
      { text: "<name: 'John'>", isCorrect: false }
    ],
    correctAnswer: "{'name': 'John'}",
    points: 1
  }
];

async function updateQuestions() {
  await mongoose.connect('mongodb://localhost:27017/attendence');
  await Question.deleteMany({ type: 'mcq' }); // Remove old MCQs
  await EligibilityTest.deleteMany({}); // Remove all old/incomplete tests
  await Question.insertMany(questions);
  console.log('Added only JS and Python MCQ questions and cleared old tests!');
  await mongoose.disconnect();
}

updateQuestions();
