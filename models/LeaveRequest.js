const mongoose = require('mongoose');

const leaveRequestSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  leaveType: {
    type: String,
    enum: ['sick', 'casual', 'emergency', 'personal', 'medical', 'compensation'],
    required: [true, 'Please specify leave type']
  },
  startDate: {
    type: Date,
    required: [true, 'Please provide start date']
  },
  endDate: {
    type: Date,
    required: [true, 'Please provide end date']
  },
  numberOfDays: {
    type: Number,
    required: true
  },
  reason: {
    type: String,
    required: [true, 'Please provide a reason for leave'],
    maxlength: [500, 'Reason cannot exceed 500 characters']
  },
  attachment: {
    type: String // URL to uploaded document if any
  },
  status: {
    type: String,
    enum: ['pending', 'test-required', 'test-taken', 'approved', 'rejected', 'retest'],
    default: 'pending'
  },
  testAttempt: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'TestAttempt'
  },
  testScore: {
    type: Number,
    min: 0,
    max: 100
  },
  testPassed: {
    type: Boolean,
    default: null
  },
  adminRemarks: {
    type: String,
    maxlength: [500, 'Remarks cannot exceed 500 characters']
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: {
    type: Date
  },
  rejectedAt: {
    type: Date
  },
  rejectionReason: {
    type: String
  },
  // Compensation Leave specific fields
  compensationDetails: {
    occasion: {
      type: String // Festival/Sunday name
    },
    topicsCovered: {
      type: String // Detailed list of topics
    },
    chaptersCompleted: {
      type: String // Chapters/units finished
    },
    subjectsTaught: {
      type: String // Subjects covered
    },
    hoursCompleted: {
      type: Number // Total teaching hours
    },
    additionalNotes: {
      type: String // Extra information
    },
    studentsPresent: {
      type: Number // Attendance count
    }
  }
}, {
  timestamps: true
});

// Calculate number of days before saving
leaveRequestSchema.pre('save', function(next) {
  if (this.startDate && this.endDate) {
    const diffTime = Math.abs(this.endDate - this.startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    this.numberOfDays = diffDays;
  }
  next();
});

// Index for efficient queries
leaveRequestSchema.index({ student: 1, createdAt: -1 });
leaveRequestSchema.index({ status: 1 });

module.exports = mongoose.model('LeaveRequest', leaveRequestSchema);
