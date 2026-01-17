const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

const jsAndPythonQuestions = [
  // JavaScript Questions
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'JavaScript',
    question: 'What is the correct way to declare a variable in JavaScript?',
    options: [
      { text: 'var x = 5;', isCorrect: true },
      { text: 'variable x = 5;', isCorrect: false },
      { text: 'v x = 5;', isCorrect: false },
      { text: 'x := 5;', isCorrect: false }
    ],
    correctAnswer: 'var x = 5;',
    points: 5,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'JavaScript',
    question: 'Which keyword is used to define a function in JavaScript?',
    options: [
      { text: 'function', isCorrect: true },
      { text: 'def', isCorrect: false },
      { text: 'func', isCorrect: false },
      { text: 'define', isCorrect: false }
    ],
    correctAnswer: 'function',
    points: 5,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'JavaScript',
    question: 'What will be the output of: console.log(typeof [])?',
    options: [
      { text: 'array', isCorrect: false },
      { text: 'object', isCorrect: true },
      { text: 'list', isCorrect: false },
      { text: 'undefined', isCorrect: false }
    ],
    correctAnswer: 'object',
    points: 10,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'JavaScript',
    question: 'Which method is used to add elements to the end of an array in JavaScript?',
    options: [
      { text: 'push()', isCorrect: true },
      { text: 'add()', isCorrect: false },
      { text: 'append()', isCorrect: false },
      { text: 'insert()', isCorrect: false }
    ],
    correctAnswer: 'push()',
    points: 10,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    subject: 'JavaScript',
    question: 'What is the purpose of "use strict" in JavaScript?',
    options: [
      { text: 'Enforces stricter parsing and error handling', isCorrect: true },
      { text: 'Makes code run faster', isCorrect: false },
      { text: 'Enables new ES6 features', isCorrect: false },
      { text: 'Declares variables automatically', isCorrect: false }
    ],
    correctAnswer: 'Enforces stricter parsing and error handling',
    points: 15,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'JavaScript',
    question: 'Which of the following is NOT a JavaScript data type?',
    options: [
      { text: 'String', isCorrect: false },
      { text: 'Number', isCorrect: false },
      { text: 'Boolean', isCorrect: false },
      { text: 'Character', isCorrect: true }
    ],
    correctAnswer: 'Character',
    points: 10,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'JavaScript',
    question: 'How do you create a comment in JavaScript?',
    options: [
      { text: '// This is a comment', isCorrect: true },
      { text: '# This is a comment', isCorrect: false },
      { text: '/* This is a comment', isCorrect: false },
      { text: '<!-- This is a comment -->', isCorrect: false }
    ],
    correctAnswer: '// This is a comment',
    points: 5,
    isActive: true
  },

  // Python Questions
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Python',
    question: 'What is the correct file extension for Python files?',
    options: [
      { text: '.py', isCorrect: true },
      { text: '.python', isCorrect: false },
      { text: '.pt', isCorrect: false },
      { text: '.pyt', isCorrect: false }
    ],
    correctAnswer: '.py',
    points: 5,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Python',
    question: 'Which keyword is used to define a function in Python?',
    options: [
      { text: 'def', isCorrect: true },
      { text: 'function', isCorrect: false },
      { text: 'func', isCorrect: false },
      { text: 'define', isCorrect: false }
    ],
    correctAnswer: 'def',
    points: 5,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Python',
    question: 'What will be the output of: print(type([]))?',
    options: [
      { text: "<class 'list'>", isCorrect: true },
      { text: "<class 'array'>", isCorrect: false },
      { text: "<class 'tuple'>", isCorrect: false },
      { text: "<class 'dict'>", isCorrect: false }
    ],
    correctAnswer: "<class 'list'>",
    points: 10,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Python',
    question: 'Which method is used to add an element to the end of a list in Python?',
    options: [
      { text: 'append()', isCorrect: true },
      { text: 'add()', isCorrect: false },
      { text: 'push()', isCorrect: false },
      { text: 'insert()', isCorrect: false }
    ],
    correctAnswer: 'append()',
    points: 10,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Python',
    question: 'How do you create a comment in Python?',
    options: [
      { text: '# This is a comment', isCorrect: true },
      { text: '// This is a comment', isCorrect: false },
      { text: '/* This is a comment */', isCorrect: false },
      { text: '<!-- This is a comment -->', isCorrect: false }
    ],
    correctAnswer: '# This is a comment',
    points: 5,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Python',
    question: 'What is the correct way to create a dictionary in Python?',
    options: [
      { text: '{"name": "John"}', isCorrect: true },
      { text: '["name": "John"]', isCorrect: false },
      { text: '("name": "John")', isCorrect: false },
      { text: '<"name": "John">', isCorrect: false }
    ],
    correctAnswer: '{"name": "John"}',
    points: 10,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    subject: 'Python',
    question: 'What is the output of: print(2 ** 3)?',
    options: [
      { text: '8', isCorrect: true },
      { text: '6', isCorrect: false },
      { text: '9', isCorrect: false },
      { text: '5', isCorrect: false }
    ],
    correctAnswer: '8',
    points: 15,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Python',
    question: 'Which of the following is used to start a loop in Python?',
    options: [
      { text: 'for', isCorrect: false },
      { text: 'loop', isCorrect: false },
      { text: 'while', isCorrect: false },
      { text: 'Both for and while', isCorrect: true }
    ],
    correctAnswer: 'Both for and while',
    points: 10,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Python',
    question: 'What does the len() function do in Python?',
    options: [
      { text: 'Returns the length of an object', isCorrect: true },
      { text: 'Returns the last element', isCorrect: false },
      { text: 'Returns the type of object', isCorrect: false },
      { text: 'Returns the first element', isCorrect: false }
    ],
    correctAnswer: 'Returns the length of an object',
    points: 5,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Python',
    question: 'What is the correct syntax for a lambda function in Python?',
    options: [
      { text: 'lambda x: x + 1', isCorrect: true },
      { text: 'def lambda(x): x + 1', isCorrect: false },
      { text: 'function(x): x + 1', isCorrect: false },
      { text: 'lambda(x) => x + 1', isCorrect: false }
    ],
    correctAnswer: 'lambda x: x + 1',
    points: 10,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    subject: 'JavaScript',
    question: 'What is a closure in JavaScript?',
    options: [
      { text: 'A function that has access to outer function scope', isCorrect: true },
      { text: 'A way to close browser window', isCorrect: false },
      { text: 'A type of loop', isCorrect: false },
      { text: 'A built-in object', isCorrect: false }
    ],
    correctAnswer: 'A function that has access to outer function scope',
    points: 15,
    isActive: true
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'hard',
    subject: 'Python',
    question: 'What is the difference between a list and a tuple in Python?',
    options: [
      { text: 'Lists are mutable, tuples are immutable', isCorrect: true },
      { text: 'Lists are immutable, tuples are mutable', isCorrect: false },
      { text: 'Lists use [], tuples use {}', isCorrect: false },
      { text: 'No difference', isCorrect: false }
    ],
    correctAnswer: 'Lists are mutable, tuples are immutable',
    points: 15,
    isActive: true
  }
];

async function addJSPythonQuestions() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_system');
    console.log('Connected to MongoDB\n');

    // First, deactivate all existing MCQ questions
    await Question.updateMany(
      { type: 'mcq' },
      { $set: { isActive: false } }
    );
    console.log('Deactivated all existing MCQ questions\n');

    // Add new JavaScript and Python questions
    let added = 0;
    for (const question of jsAndPythonQuestions) {
      await Question.create(question);
      added++;
      console.log(`✅ Added: ${question.question.substring(0, 50)}...`);
    }

    console.log(`\n✅ Successfully added ${added} JavaScript & Python questions!`);
    
    const totalMCQ = await Question.countDocuments({ type: 'mcq', isActive: true });
    const jsMCQ = await Question.countDocuments({ type: 'mcq', isActive: true, subject: 'JavaScript' });
    const pyMCQ = await Question.countDocuments({ type: 'mcq', isActive: true, subject: 'Python' });
    const codingCount = await Question.countDocuments({ type: 'coding', isActive: true });
    
    console.log('\n📊 Database Summary:');
    console.log('====================');
    console.log(`Total Active MCQ Questions: ${totalMCQ}`);
    console.log(`  - JavaScript Questions: ${jsMCQ}`);
    console.log(`  - Python Questions: ${pyMCQ}`);
    console.log(`Total Active Coding Questions: ${codingCount}`);
    console.log('\n✅ Now quiz will only show JavaScript & Python questions!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

addJSPythonQuestions();
