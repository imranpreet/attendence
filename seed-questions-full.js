// Seeder: Adds 7 MCQ and 3 coding questions for both 1st and 2nd year, with easy and hard difficulty
const mongoose = require('mongoose');
const Question = require('./models/Question');

const MONGO_URI = 'mongodb://localhost:27017/attendence';

const questions = [];

// Helper to generate MCQ
function mcq(year, difficulty, i) {
  return {
    type: 'mcq',
    category: 'programming',
    difficulty,
    year,
    subject: 'JavaScript',
    question: `MCQ Q${i} for year ${year} (${difficulty})?`,
    options: [
      { text: 'Option 1', isCorrect: i % 4 === 0 },
      { text: 'Option 2', isCorrect: i % 4 === 1 },
      { text: 'Option 3', isCorrect: i % 4 === 2 },
      { text: 'Option 4', isCorrect: i % 4 === 3 }
    ],
    correctAnswer: `Option ${(i % 4) + 1}`,
    points: 1
  };
}

// Helper to generate Coding
function coding(year, difficulty, i) {
  return {
    type: 'coding',
    category: 'programming',
    difficulty,
    year,
    subject: i % 2 === 0 ? 'JavaScript' : 'Python',
    question: `Coding Q${i} for year ${year} (${difficulty})`,
    problemStatement: `Write a function for coding Q${i} (${difficulty})`,
    sampleSolution: i % 2 === 0 ? 'function solution() { return true; }' : 'def solution():\n    return True',
    points: 2
  };
}

// Add 7 MCQ and 3 coding for each year/difficulty
for (const year of [1, 2]) {
  const difficulty = year === 1 ? 'easy' : 'hard';
  for (let i = 1; i <= 7; i++) {
    questions.push(mcq(year, difficulty, i));
  }
  for (let i = 1; i <= 3; i++) {
    questions.push(coding(year, difficulty, i));
  }
}

async function seedQuestions() {
  await mongoose.connect(MONGO_URI);
  await Question.deleteMany({});
  await Question.insertMany(questions);
  console.log('Seeded 7 MCQ and 3 coding questions for both years!');
  await mongoose.disconnect();
}

seedQuestions().catch(err => {
  console.error('Seeder error:', err);
  process.exit(1);
});
