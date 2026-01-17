const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['mcq', 'coding'],
    required: true
  },
  category: {
    type: String,
    enum: ['general', 'technical', 'aptitude', 'logical', 'programming'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  year: {
    type: Number,
    enum: [1, 2],
    default: 1,
    required: true
  },
  subject: {
    type: String,
    trim: true
  },
  
  // MCQ Fields
  question: {
    type: String,
    required: [true, 'Question text is required'],
    trim: true
  },
  options: [{
    text: String,
    isCorrect: Boolean
  }],
  correctAnswer: {
    type: String // For MCQ
  },
  
  // Coding Question Fields
  problemStatement: {
    type: String
  },
  inputFormat: {
    type: String
  },
  outputFormat: {
    type: String
  },
  constraints: {
    type: String
  },
  sampleInput: {
    type: String
  },
  sampleOutput: {
    type: String
  },
  sampleSolution: {
    type: String // For coding questions - sample solution code
  },
  testCases: [{
    input: String,
    expectedOutput: String,
    isHidden: {
      type: Boolean,
      default: false
    }
  }],
  
  // Common fields
  points: {
    type: Number,
    default: 1,
    min: 1
  },
  timeLimit: {
    type: Number, // in seconds for coding questions
    default: 2
  },
  hints: [String],
  explanation: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  usageCount: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for efficient queries
questionSchema.index({ type: 1, category: 1, difficulty: 1, isActive: 1 });

module.exports = mongoose.model('Question', questionSchema);
