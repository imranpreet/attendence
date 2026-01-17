const mongoose = require('mongoose');
const User = require('./models/User');
const Question = require('./models/Question');

// Connect and seed
const seed = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/leave-management');
    console.log('✅ Connected to MongoDB');

    // Clear old data
    await User.deleteMany({});
    await Question.deleteMany({});
    console.log('🗑️  Cleared old data');

    // Create admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@lms.com',
      password: 'Admin@123',
      role: 'admin',
      isActive: true
    });
    console.log('✅ Admin created:', admin.email);

    // Create student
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
    console.log('✅ Student created:', student.email);

    // Create 10 JavaScript/Programming questions
    const questions = [
      {
        type: 'mcq',
        category: 'programming',
        difficulty: 'easy',
        subject: 'JavaScript',
        question: 'What does the "this" keyword refer to in JavaScript?',
        options: [
          { text: 'The global object', isCorrect: false },
          { text: 'The current function', isCorrect: false },
          { text: 'The object that is executing the current function', isCorrect: true },
          { text: 'The parent function', isCorrect: false }
        ],
        correctAnswer: 'The object that is executing the current function',
        points: 10,
        createdBy: admin._id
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
        points: 10,
        createdBy: admin._id
      },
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
          { text: 'declare x = 5;', isCorrect: false }
        ],
        correctAnswer: 'var x = 5;',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'programming',
        difficulty: 'medium',
        subject: 'JavaScript',
        question: 'Which operator is used to assign a value to a variable?',
        options: [
          { text: '*', isCorrect: false },
          { text: '-', isCorrect: false },
          { text: '=', isCorrect: true },
          { text: 'x', isCorrect: false }
        ],
        correctAnswer: '=',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'programming',
        difficulty: 'easy',
        subject: 'JavaScript',
        question: 'What will "typeof null" return in JavaScript?',
        options: [
          { text: '"null"', isCorrect: false },
          { text: '"undefined"', isCorrect: false },
          { text: '"object"', isCorrect: true },
          { text: '"number"', isCorrect: false }
        ],
        correctAnswer: '"object"',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'technical',
        difficulty: 'medium',
        subject: 'Computer Science',
        question: 'Which data structure uses LIFO (Last In First Out) principle?',
        options: [
          { text: 'Queue', isCorrect: false },
          { text: 'Stack', isCorrect: true },
          { text: 'Array', isCorrect: false },
          { text: 'Linked List', isCorrect: false }
        ],
        correctAnswer: 'Stack',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'programming',
        difficulty: 'medium',
        subject: 'JavaScript',
        question: 'What is a closure in JavaScript?',
        options: [
          { text: 'A function that has access to variables in its outer scope', isCorrect: true },
          { text: 'A way to close a program', isCorrect: false },
          { text: 'A type of loop', isCorrect: false },
          { text: 'A method to close files', isCorrect: false }
        ],
        correctAnswer: 'A function that has access to variables in its outer scope',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'programming',
        difficulty: 'easy',
        subject: 'JavaScript',
        question: 'Which symbol is used for single line comments in JavaScript?',
        options: [
          { text: '//', isCorrect: true },
          { text: '/* */', isCorrect: false },
          { text: '#', isCorrect: false },
          { text: '--', isCorrect: false }
        ],
        correctAnswer: '//',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'programming',
        difficulty: 'medium',
        subject: 'JavaScript',
        question: 'What does JSON stand for?',
        options: [
          { text: 'JavaScript Object Notation', isCorrect: true },
          { text: 'JavaScript Online Network', isCorrect: false },
          { text: 'Java Standard Output Name', isCorrect: false },
          { text: 'JavaScript Object Name', isCorrect: false }
        ],
        correctAnswer: 'JavaScript Object Notation',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'programming',
        difficulty: 'easy',
        subject: 'JavaScript',
        question: 'How do you create a function in JavaScript?',
        options: [
          { text: 'function myFunction()', isCorrect: true },
          { text: 'function:myFunction()', isCorrect: false },
          { text: 'create myFunction()', isCorrect: false },
          { text: 'function = myFunction()', isCorrect: false }
        ],
        correctAnswer: 'function myFunction()',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'aptitude',
        difficulty: 'easy',
        subject: 'Mathematics',
        question: 'What is 15% of 200?',
        options: [
          { text: '25', isCorrect: false },
          { text: '30', isCorrect: true },
          { text: '35', isCorrect: false },
          { text: '40', isCorrect: false }
        ],
        correctAnswer: '30',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'logical',
        difficulty: 'easy',
        subject: 'Reasoning',
        question: 'Complete the series: 2, 4, 8, 16, __',
        options: [
          { text: '24', isCorrect: false },
          { text: '32', isCorrect: true },
          { text: '28', isCorrect: false },
          { text: '20', isCorrect: false }
        ],
        correctAnswer: '32',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'general',
        difficulty: 'easy',
        subject: 'Science',
        question: 'What is the chemical symbol for water?',
        options: [
          { text: 'H2O', isCorrect: true },
          { text: 'CO2', isCorrect: false },
          { text: 'O2', isCorrect: false },
          { text: 'NaCl', isCorrect: false }
        ],
        correctAnswer: 'H2O',
        points: 10,
        createdBy: admin._id
      },
      {
        type: 'mcq',
        category: 'technical',
        difficulty: 'medium',
        subject: 'Database',
        question: 'What does SQL stand for?',
        options: [
          { text: 'Structured Query Language', isCorrect: true },
          { text: 'Standard Question Language', isCorrect: false },
          { text: 'Simple Query Language', isCorrect: false },
          { text: 'System Query Language', isCorrect: false }
        ],
        correctAnswer: 'Structured Query Language',
        points: 10,
        createdBy: admin._id
      }
    ];

    const createdQuestions = await Question.insertMany(questions);
    console.log(`✅ ${createdQuestions.length} questions created`);

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('📌 Login Credentials:');
    console.log('   Student: student@test.com / Student@123');
    console.log('   Admin: admin@lms.com / Admin@123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seed();
