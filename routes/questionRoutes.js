const express = require('express');
const router = express.Router();
const {
  createQuestion,
  getAllQuestions,
  getQuestion,
  updateQuestion,
  deleteQuestion,
  toggleQuestionActive,
  getQuestionStats,
  bulkCreateQuestions
} = require('../controllers/questionController');
const { protect, authorize } = require('../middleware/auth');
const { questionValidation, validate } = require('../middleware/validation');

// All routes are admin only
router.use(protect, authorize('admin'));

router.post('/', questionValidation, validate, createQuestion);
router.post('/bulk', bulkCreateQuestions);
router.get('/', getAllQuestions);
router.get('/stats/summary', getQuestionStats);
router.get('/:id', getQuestion);
router.put('/:id', updateQuestion);
router.delete('/:id', deleteQuestion);
router.put('/:id/toggle-active', toggleQuestionActive);

module.exports = router;
