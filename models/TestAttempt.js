const mongoose = require('mongoose');

const testAttemptSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  leaveRequest: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LeaveRequest',
    required: true
  },
  questions: [{
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true
    },
    studentAnswer: {
      type: String // Answer text for MCQ, code for coding questions
    },
    isCorrect: {
      type: Boolean,
      default: null
    },
    pointsEarned: {
      type: Number,
      default: 0
    },
    timeTaken: {
      type: Number // in seconds
    }
  }],
  startedAt: {
    type: Date,
    default: Date.now
  },
  submittedAt: {
    type: Date
  },
  duration: {
    type: Number, // Total time in minutes
    default: 30
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  totalPoints: {
    type: Number,
    required: true
  },
  score: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['in-progress', 'submitted', 'evaluated', 'expired'],
    default: 'in-progress'
  },
  passed: {
    type: Boolean,
    default: null
  },
  result: {
    type: String,
    enum: ['approved', 'retest', 'rejected', null],
    default: null
  },
  feedback: {
    type: String
  },
  attemptNumber: {
    type: Number,
    default: 1
  }
}, {
  timestamps: true
});

// Calculate score before saving
testAttemptSchema.pre('save', function(next) {
  if (this.status === 'evaluated') {
    const totalEarned = this.questions.reduce((sum, q) => sum + (q.pointsEarned || 0), 0);
    this.pointsEarned = totalEarned;
    this.score = (totalEarned / this.totalPoints) * 100;
    
    const passingScore = parseFloat(process.env.PASSING_SCORE_PERCENTAGE) || 80; // Changed to 80%
    const retestScore = parseFloat(process.env.RETEST_SCORE_PERCENTAGE) || 50;
    
    if (this.score >= passingScore) {
      this.passed = true;
      this.result = 'approved';
    } else if (this.score >= retestScore) {
      this.passed = false;
      this.result = 'retest';
    } else {
      this.passed = false;
      this.result = 'rejected';
    }
  }
  next();
});

// Index for efficient queries
testAttemptSchema.index({ student: 1, leaveRequest: 1 });
testAttemptSchema.index({ status: 1 });

module.exports = mongoose.model('TestAttempt', testAttemptSchema);
