const express = require('express');
const router = express.Router();
const {
  createLeaveRequest,
  getMyLeaveRequests,
  getLeaveRequest,
  getAllLeaveRequests,
  updateLeaveStatus,
  deleteLeaveRequest,
  getLeaveStats
} = require('../controllers/leaveController');
const { protect, authorize } = require('../middleware/auth');
const { leaveRequestValidation, validate } = require('../middleware/validation');

// Student routes
router.post('/', protect, authorize('student'), leaveRequestValidation, validate, createLeaveRequest);
router.get('/my-leaves', protect, authorize('student'), getMyLeaveRequests);
router.delete('/:id', protect, authorize('student'), deleteLeaveRequest);

// Admin routes
router.get('/', protect, authorize('admin'), getAllLeaveRequests);
router.put('/:id/status', protect, authorize('admin'), updateLeaveStatus);

// Common routes
router.get('/stats/summary', protect, getLeaveStats);
router.get('/:id', protect, getLeaveRequest);

module.exports = router;
