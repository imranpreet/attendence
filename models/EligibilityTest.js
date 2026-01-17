const mongoose = require('mongoose');

const eligibilityTestSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  score: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  passed: {
    type: Boolean,
    default: false
  },
  questions: [{
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question'
    },
    studentAnswer: {
      type: String,
      default: ''
    },
    isCorrect: {
      type: Boolean,
      default: false
    },
    pointsEarned: {
      type: Number,
      default: 0
    }
  }],
  totalPoints: {
    type: Number,
    default: 0
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['in-progress', 'submitted', 'evaluated', 'cancelled'],
    default: 'in-progress'
  },
  submittedAt: Date,
  expiresAt: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

// Calculate score and pass/fail before saving
eligibilityTestSchema.pre('save', function(next) {
  if (this.status === 'evaluated') {
    const totalEarned = this.questions.reduce((sum, q) => sum + (q.pointsEarned || 0), 0);
    this.pointsEarned = totalEarned;
    
    // Calculate score based on CORRECT ANSWERS, not points
    const totalQuestions = this.questions.length;
    const correctAnswers = this.questions.filter(q => q.isCorrect).length;
    this.score = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    
    this.passed = this.score >= 80; // Must score 80% or higher
  }
  next();
});

module.exports = mongoose.model('EligibilityTest', eligibilityTestSchema);
