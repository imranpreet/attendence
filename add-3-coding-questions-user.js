const mongoose = require('mongoose');
const Question = require('./models/Question');

const codingQuestions = [
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'JavaScript',
  question: 'Reverse a String',
  problemStatement: 'Write a function that takes a string as input and returns the reversed string.',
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
    subject: 'JavaScript',
  question: 'Reverse a String',
  problemStatement: 'Write a function that takes a string as input and returns the reversed string.',
    inputFormat: 'A single string s',
    outputFormat: 'Reversed string',
    constraints: '1 <= s.length <= 100',
    sampleInput: 'world',
    sampleOutput: 'dlrow',
    points: 5
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    year: 1,
    subject: 'JavaScript',
  question: 'Reverse a String',
  problemStatement: 'Write a function that takes a string as input and returns the reversed string.',
    inputFormat: 'A single string s',
    outputFormat: 'Reversed string',
    constraints: '1 <= s.length <= 100',
    sampleInput: 'openai',
    sampleOutput: 'ianepo',
    points: 5
  }
];

async function addCodingQuestions() {
  await mongoose.connect('mongodb://localhost:27017/leave_management_system');
  await Question.deleteMany({ type: 'coding', year: 1 });
  await Question.insertMany(codingQuestions);
  console.log('3 coding questions (reverse string) for 1st year added!');
  await mongoose.disconnect();
}

addCodingQuestions();
