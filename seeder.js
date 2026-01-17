const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Question = require('./models/Question');

// Load environment variables
dotenv.config();

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// Sample questions data
// ===============================
// Sample Questions (JS & Python)
// ===============================
const sampleQuestions = [
  // -------------------------------
  // JavaScript MCQ Questions
  // -------------------------------
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'JavaScript',
    question: 'What is the correct way to declare a variable in JavaScript?',
    options: [
      { text: 'int x = 5', isCorrect: false },
      { text: 'var x = 5', isCorrect: true },
      { text: 'variable x = 5', isCorrect: false },
      { text: 'x := 5', isCorrect: false }
    ],
    correctAnswer: 'var x = 5',
    points: 1,
    explanation: 'In JavaScript, variables are declared using var, let, or const.'
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'JavaScript',
    question: 'Which method is used to add an element at the end of an array?',
    options: [
      { text: 'push()', isCorrect: true },
      { text: 'pop()', isCorrect: false },
      { text: 'shift()', isCorrect: false },
      { text: 'unshift()', isCorrect: false }
    ],
    correctAnswer: 'push()',
    points: 2,
    explanation: 'push() adds an element to the end of an array.'
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'JavaScript',
    question: 'What does the "this" keyword refer to in JavaScript?',
    options: [
      { text: 'Global object', isCorrect: false },
      { text: 'Current function', isCorrect: false },
      { text: 'Object executing the function', isCorrect: true },
      { text: 'Parent function', isCorrect: false }
    ],
    correctAnswer: 'Object executing the function',
    points: 2,
    explanation: '"this" refers to the object that calls the function.'
  },

  // -------------------------------
  // Python MCQ Questions
  // -------------------------------
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'easy',
    subject: 'Python',
    question: 'Which keyword is used to define a function in Python?',
    options: [
      { text: 'function', isCorrect: false },
      { text: 'def', isCorrect: true },
      { text: 'define', isCorrect: false },
      { text: 'func', isCorrect: false }
    ],
    correctAnswer: 'def',
    points: 1,
    explanation: 'Python functions are defined using the def keyword.'
  },
  {
    type: 'mcq',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Python',
    question: 'What does the len() function do?',
    options: [
      { text: 'Returns length of an object', isCorrect: true },
      { text: 'Prints object', isCorrect: false },
      { text: 'Returns type', isCorrect: false },
      { text: 'Converts to integer', isCorrect: false }
    ],
    correctAnswer: 'Returns length of an object',
    points: 2,
    explanation: 'len() returns the number of elements in an object.'
  },

  // -------------------------------
  // JavaScript Coding Question
  // -------------------------------
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'easy',
    subject: 'JavaScript',
    question: 'Check if a number is even or odd',
    problemStatement: 'Write a function that checks whether a given number is even or odd.',
    inputFormat: 'An integer n',
    outputFormat: '"Even" or "Odd"',
    constraints: '-1000 <= n <= 1000',
    sampleInput: '4',
    sampleOutput: 'Even',
    testCases: [
      { input: '4', expectedOutput: 'Even', isHidden: false },
      { input: '7', expectedOutput: 'Odd', isHidden: false }
    ],
    points: 5,
    explanation: 'Even numbers are divisible by 2.'
  },

  // -------------------------------
  // Python Coding Questions
  // -------------------------------
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Python',
    question: 'Reverse a string',
    problemStatement: 'Write a function to reverse a given string.',
    inputFormat: 'A string s',
    outputFormat: 'Reversed string',
    constraints: '1 <= length of s <= 1000',
    sampleInput: 'hello',
    sampleOutput: 'olleh',
    testCases: [
      { input: 'hello', expectedOutput: 'olleh', isHidden: false },
      { input: 'python', expectedOutput: 'nohtyp', isHidden: false }
    ],
    points: 6,
    explanation: 'The string should be reversed character by character.'
  },
  {
    type: 'coding',
    category: 'programming',
    difficulty: 'medium',
    subject: 'Python',
    question: 'Find factorial of a number',
    problemStatement: 'Write a function to calculate the factorial of a number.',
    inputFormat: 'A non-negative integer n',
    outputFormat: 'Factorial of n',
    constraints: '0 <= n <= 10',
    sampleInput: '5',
    sampleOutput: '120',
    testCases: [
      { input: '5', expectedOutput: '120', isHidden: false },
      { input: '0', expectedOutput: '1', isHidden: false }
    ],
    points: 7,
    explanation: 'Factorial is the product of all positive integers up to n.'
  }
];


// Seed database
const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany();
    await Question.deleteMany();

    // Create admin user
    console.log('👤 Creating admin user...');
    const admin = await User.create({
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@lms.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
      isActive: true
    });
    console.log(`✅ Admin created: ${admin.email}`);

    // Create sample student
    console.log('👤 Creating sample student...');
    const student = await User.create({
      name: 'John Doe',
      email: 'student@test.com',
      password: 'Student@123',
      role: 'student',
      rollNumber: 'CS2021001',
      department: 'Computer Science',
      year: 3,
      phoneNumber: '9876543210',
      isActive: true
    });
    console.log(`✅ Student created: ${student.email}`);

    // Add admin reference to questions
    const questionsWithAdmin = sampleQuestions.map(q => ({
      ...q,
      createdBy: admin._id
    }));

    // Create questions
    console.log('📝 Creating sample questions...');
    const questions = await Question.insertMany(questionsWithAdmin);
    console.log(`✅ ${questions.length} questions created`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📌 Login Credentials:');
    console.log('   Admin:');
    console.log(`   Email: ${admin.email}`);
    console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);
    console.log('\n   Student:');
    console.log(`   Email: ${student.email}`);
    console.log('   Password: Student@123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();
