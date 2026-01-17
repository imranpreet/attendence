const express = require('express');
const router = express.Router();
const {
  generateTest,
  getTestAttempt,
  submitAnswer,
  submitTest,
  getAllTestAttempts,
  getTestStats
} = require('../controllers/testController');
const { protect, authorize } = require('../middleware/auth');

// Student routes
router.post('/generate/:leaveId', protect, authorize('student'), generateTest);
router.get('/:id', protect, getTestAttempt);
router.put('/:id/answer/:questionIndex', protect, authorize('student'), submitAnswer);
router.post('/:id/submit', protect, authorize('student'), submitTest);

// Admin routes
router.get('/', protect, authorize('admin'), getAllTestAttempts);
router.get('/stats/summary', protect, authorize('admin'), getTestStats);

module.exports = router;
