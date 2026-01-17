const mongoose = require('mongoose');
const Question = require('./models/Question');

const questions = [
  {
    type: 'mcq',
    category: 'general',
    difficulty: 'easy',
    year: 1,
    subject: 'General',
    question: 'What is the capital of India?',
    options: [
      { text: 'Delhi', isCorrect: true },
      { text: 'Mumbai', isCorrect: false },
      { text: 'Kolkata', isCorrect: false },
      { text: 'Chennai', isCorrect: false }
    ],
    correctAnswer: 'Delhi',
    points: 1
  },
  {
    type: 'mcq',
    category: 'general',
    difficulty: 'easy',
    year: 1,
    subject: 'General',
    question: 'Which is the largest planet in our solar system?',
    options: [
      { text: 'Earth', isCorrect: false },
      { text: 'Jupiter', isCorrect: true },
      { text: 'Mars', isCorrect: false },
      { text: 'Venus', isCorrect: false }
    ],
    correctAnswer: 'Jupiter',
    points: 1
  },
  {
    type: 'mcq',
    category: 'general',
    difficulty: 'easy',
    year: 1,
    subject: 'General',
    question: 'What is the chemical symbol for water?',
    options: [
      { text: 'O2', isCorrect: false },
      { text: 'H2O', isCorrect: true },
      { text: 'CO2', isCorrect: false },
      { text: 'NaCl', isCorrect: false }
    ],
    correctAnswer: 'H2O',
    points: 1
  },
  {
    type: 'mcq',
    category: 'general',
    difficulty: 'easy',
    year: 1,
    subject: 'General',
    question: 'Who wrote the national anthem of India?',
    options: [
      { text: 'Rabindranath Tagore', isCorrect: true },
      { text: 'Bankim Chandra Chatterjee', isCorrect: false },
      { text: 'Mahatma Gandhi', isCorrect: false },
      { text: 'Jawaharlal Nehru', isCorrect: false }
    ],
    correctAnswer: 'Rabindranath Tagore',
    points: 1
  },
  {
    type: 'mcq',
    category: 'general',
    difficulty: 'easy',
    year: 1,
    subject: 'General',
    question: 'Which gas do plants absorb from the atmosphere?',
    options: [
      { text: 'Oxygen', isCorrect: false },
      { text: 'Carbon Dioxide', isCorrect: true },
      { text: 'Nitrogen', isCorrect: false },
      { text: 'Hydrogen', isCorrect: false }
    ],
    correctAnswer: 'Carbon Dioxide',
    points: 1
  },
  {
    type: 'mcq',
    category: 'general',
    difficulty: 'easy',
    year: 1,
    subject: 'General',
    question: 'What is the boiling point of water?',
    options: [
      { text: '100°C', isCorrect: true },
      { text: '0°C', isCorrect: false },
      { text: '50°C', isCorrect: false },
      { text: '200°C', isCorrect: false }
    ],
    correctAnswer: '100°C',
    points: 1
  },
  {
    type: 'mcq',
    category: 'general',
    difficulty: 'easy',
    year: 1,
    subject: 'General',
    question: 'Who is known as the Father of the Nation in India?',
    options: [
      { text: 'Jawaharlal Nehru', isCorrect: false },
      { text: 'Mahatma Gandhi', isCorrect: true },
      { text: 'Sardar Patel', isCorrect: false },
      { text: 'Subhas Chandra Bose', isCorrect: false }
    ],
    correctAnswer: 'Mahatma Gandhi',
    points: 1
  }
];

async function addQuestions() {
  await mongoose.connect('mongodb://localhost:27017/leave_management_system');
  await Question.insertMany(questions);
  console.log('7 MCQ questions for 1st year (easy) added!');
  await mongoose.disconnect();
}

addQuestions();
