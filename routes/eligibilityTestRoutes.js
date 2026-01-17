const express = require('express');
const router = express.Router();
const eligibilityTestController = require('../controllers/eligibilityTestController');
const { protect } = require('../middleware/auth');

// Check if student is eligible to apply for leave
router.get('/status', protect, eligibilityTestController.checkEligibilityStatus);

// Cancel active test to allow retake
router.post('/cancel-active', protect, eligibilityTestController.cancelActiveTest);

// Start a new eligibility test
router.post('/start', protect, eligibilityTestController.startEligibilityTest);

// Submit eligibility test
router.post('/:testId/submit', protect, eligibilityTestController.submitEligibilityTest);

// Get eligibility test details
router.get('/:testId', protect, eligibilityTestController.getEligibilityTestDetails);

module.exports = router;
