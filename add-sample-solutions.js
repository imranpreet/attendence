const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

const sampleSolutions = {
  'Reverse a String': `function reverseString(str) {
    return str.split('').reverse().join('');
}

// OR using a loop
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}`,

  'Find Sum of Array': `function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

// OR using reduce
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}`,

  'Check Palindrome': `function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed ? 'Yes' : 'No';
}

// OR using two pointers
function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;
    while (left < right) {
        if (str[left] !== str[right]) {
            return 'No';
        }
        left++;
        right--;
    }
    return 'Yes';
}`,

  'Even or Odd': `function checkEvenOdd(n) {
    return n % 2 === 0 ? 'Even' : 'Odd';
}

// OR using bitwise operator
function checkEvenOdd(n) {
    return (n & 1) === 0 ? 'Even' : 'Odd';
}`,

  'Factorial of a Number': `function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// OR using recursion
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}`,

  'Find Maximum in Array': `function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// OR using Math.max
function findMax(arr) {
    return Math.max(...arr);
}`,

  'Write a function to check if a number is even or odd': `def checkEvenOdd(n):
    if n % 2 == 0:
        return "Even"
    else:
        return "Odd"`,

  'Write a JavaScript function called "addNumbers" that takes two parameters (a, b) and returns their sum.': `function addNumbers(a, b) {
    return a + b;
}

// Test cases:
console.log(addNumbers(5, 3));  // Output: 8
console.log(addNumbers(10, 20)); // Output: 30`,

  'Write a Python function called "is_even" that takes a number as parameter and returns True if the number is even, False otherwise.': `def is_even(num):
    if num % 2 == 0:
        return True
    else:
        return False

# OR using single line
def is_even(num):
    return num % 2 == 0`,

  'Find the nth Fibonacci number': `function fibonacci(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

// OR using recursion
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}`,

  'Find the factorial of a number': `function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}`,

  'Reverse a string': `function reverseString(str) {
    return str.split('').reverse().join('');
}`,

  'Write a JavaScript function called "removeDuplicates" that takes an array as parameter and returns a new array with all duplicate values removed.': `function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// OR using filter
function removeDuplicates(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
}

// Test cases:
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // Output: [1, 2, 3, 4, 5]
console.log(removeDuplicates(['a', 'b', 'a', 'c']));  // Output: ['a', 'b', 'c']`
};

async function addSampleSolutions() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance_system');
    console.log('✅ Connected to MongoDB');

    const codingQuestions = await Question.find({ type: 'coding' });
    console.log(`\nFound ${codingQuestions.length} coding questions`);

    let updated = 0;
    for (const question of codingQuestions) {
      const solution = sampleSolutions[question.question];
      if (solution) {
        question.sampleSolution = solution;
        await question.save();
        console.log(`✅ Added solution for: ${question.question}`);
        updated++;
      } else {
        console.log(`⚠️  No solution found for: ${question.question}`);
      }
    }

    console.log(`\n✅ Successfully updated ${updated} coding questions with sample solutions!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding sample solutions:', error);
    process.exit(1);
  }
}

addSampleSolutions();
