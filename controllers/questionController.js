const Question = require('../models/Question');

/**
 * @desc    Create a new question
 * @route   POST /api/questions
 * @access  Private (Admin)
 */
const createQuestion = async (req, res) => {
  try {
    const questionData = {
      ...req.body,
      createdBy: req.user.id
    };

    const question = await Question.create(questionData);

    res.status(201).json({
      success: true,
      message: 'Question created successfully',
      data: question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating question',
      error: error.message
    });
  }
};

/**
 * @desc    Get all questions
 * @route   GET /api/questions
 * @access  Private (Admin)
 */
const getAllQuestions = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const { type, category, difficulty, isActive } = req.query;

    const query = {};
    if (type) query.type = type;
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const questions = await Question.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Question.countDocuments(query);

    res.status(200).json({
      success: true,
      count: questions.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: questions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching questions',
      error: error.message
    });
  }
};

/**
 * @desc    Get single question
 * @route   GET /api/questions/:id
 * @access  Private (Admin)
 */
const getQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.status(200).json({
      success: true,
      data: question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching question',
      error: error.message
    });
  }
};

/**
 * @desc    Update question
 * @route   PUT /api/questions/:id
 * @access  Private (Admin)
 */
const updateQuestion = async (req, res) => {
  try {
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Question updated successfully',
      data: question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating question',
      error: error.message
    });
  }
};

/**
 * @desc    Delete question
 * @route   DELETE /api/questions/:id
 * @access  Private (Admin)
 */
const deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Question deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting question',
      error: error.message
    });
  }
};

/**
 * @desc    Toggle question active status
 * @route   PUT /api/questions/:id/toggle-active
 * @access  Private (Admin)
 */
const toggleQuestionActive = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      });
    }

    question.isActive = !question.isActive;
    await question.save();

    res.status(200).json({
      success: true,
      message: `Question ${question.isActive ? 'activated' : 'deactivated'} successfully`,
      data: question
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error toggling question status',
      error: error.message
    });
  }
};

/**
 * @desc    Get question statistics
 * @route   GET /api/questions/stats/summary
 * @access  Private (Admin)
 */
const getQuestionStats = async (req, res) => {
  try {
    const stats = await Question.aggregate([
      {
        $group: {
          _id: {
            type: '$type',
            category: '$category',
            difficulty: '$difficulty'
          },
          count: { $sum: 1 }
        }
      }
    ]);

    const total = await Question.countDocuments();
    const active = await Question.countDocuments({ isActive: true });

    res.status(200).json({
      success: true,
      data: {
        total,
        active,
        inactive: total - active,
        breakdown: stats
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching question statistics',
      error: error.message
    });
  }
};

/**
 * @desc    Bulk create questions
 * @route   POST /api/questions/bulk
 * @access  Private (Admin)
 */
const bulkCreateQuestions = async (req, res) => {
  try {
    const { questions } = req.body;

    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of questions'
      });
    }

    const questionsWithCreator = questions.map(q => ({
      ...q,
      createdBy: req.user.id
    }));

    const createdQuestions = await Question.insertMany(questionsWithCreator);

    res.status(201).json({
      success: true,
      message: `${createdQuestions.length} questions created successfully`,
      data: createdQuestions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating questions in bulk',
      error: error.message
    });
  }
};

module.exports = {
  createQuestion,
  getAllQuestions,
  getQuestion,
  updateQuestion,
  deleteQuestion,
  toggleQuestionActive,
  getQuestionStats,
  bulkCreateQuestions
};
