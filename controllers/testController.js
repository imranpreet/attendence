const Question = require('../models/Question');
const TestAttempt = require('../models/TestAttempt');
const LeaveRequest = require('../models/LeaveRequest');

/**
 * @desc    Generate test for leave request
 * @route   POST /api/tests/generate/:leaveId
 * @access  Private (Student)
 */
const generateTest = async (req, res) => {
  try {
    const leaveRequest = await LeaveRequest.findById(req.params.leaveId);

    if (!leaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }

    // Check authorization
    if (leaveRequest.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Check if test already exists and is in progress
    const existingTest = await TestAttempt.findOne({
      leaveRequest: req.params.leaveId,
      status: 'in-progress'
    });

    if (existingTest) {
      return res.status(400).json({
        success: false,
        message: 'Test already in progress',
        data: existingTest
      });
    }

    // Get random questions (mix of MCQ and coding)
    const mcqQuestions = await Question.aggregate([
      { $match: { type: 'mcq', isActive: true } },
      { $sample: { size: 8 } }
    ]);

    const codingQuestions = await Question.aggregate([
      { $match: { type: 'coding', isActive: true } },
      { $sample: { size: 2 } }
    ]);

    const allQuestions = [...mcqQuestions, ...codingQuestions];

    if (allQuestions.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Not enough questions available to generate test'
      });
    }

    // Calculate total points
    const totalPoints = allQuestions.reduce((sum, q) => sum + (q.points || 1), 0);

    // Create test attempt
    const testAttempt = await TestAttempt.create({
      student: req.user.id,
      leaveRequest: req.params.leaveId,
      questions: allQuestions.map(q => ({
        question: q._id,
        studentAnswer: null,
        isCorrect: null,
        pointsEarned: 0
      })),
      totalQuestions: allQuestions.length,
      totalPoints,
      duration: parseInt(process.env.TEST_DURATION_MINUTES) || 30,
      status: 'in-progress'
    });

    // Update leave request
    leaveRequest.testAttempt = testAttempt._id;
    leaveRequest.status = 'test-taken';
    await leaveRequest.save();

    // Populate questions for response (without answers)
    const populatedTest = await TestAttempt.findById(testAttempt._id)
      .populate({
        path: 'questions.question',
        select: '-correctAnswer -testCases -explanation'
      });

    res.status(201).json({
      success: true,
      message: 'Test generated successfully',
      data: populatedTest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error generating test',
      error: error.message
    });
  }
};

/**
 * @desc    Get test attempt
 * @route   GET /api/tests/:id
 * @access  Private
 */
const getTestAttempt = async (req, res) => {
  try {
    const testAttempt = await TestAttempt.findById(req.params.id)
      .populate({
        path: 'questions.question',
        select: '-correctAnswer -testCases -explanation'
      })
      .populate('student', 'name email rollNumber')
      .populate('leaveRequest');

    if (!testAttempt) {
      return res.status(404).json({
        success: false,
        message: 'Test attempt not found'
      });
    }

    // Check authorization
    if (req.user.role === 'student' && testAttempt.student._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    res.status(200).json({
      success: true,
      data: testAttempt
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching test attempt',
      error: error.message
    });
  }
};

/**
 * @desc    Submit answer for a question
 * @route   PUT /api/tests/:id/answer/:questionIndex
 * @access  Private (Student)
 */
const submitAnswer = async (req, res) => {
  try {
    const { answer } = req.body;
    const { id, questionIndex } = req.params;

    const testAttempt = await TestAttempt.findById(id);

    if (!testAttempt) {
      return res.status(404).json({
        success: false,
        message: 'Test attempt not found'
      });
    }

    // Check authorization
    if (testAttempt.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Check if test is still in progress
    if (testAttempt.status !== 'in-progress') {
      return res.status(400).json({
        success: false,
        message: 'Test is not in progress'
      });
    }

    // Update answer
    const index = parseInt(questionIndex);
    if (index >= 0 && index < testAttempt.questions.length) {
      testAttempt.questions[index].studentAnswer = answer;
      await testAttempt.save();

      res.status(200).json({
        success: true,
        message: 'Answer saved successfully'
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid question index'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting answer',
      error: error.message
    });
  }
};

/**
 * @desc    Submit test
 * @route   POST /api/tests/:id/submit
 * @access  Private (Student)
 */
const submitTest = async (req, res) => {
  try {
    const { answers } = req.body; // Accept answers array
    
    console.log('Submit test request for ID:', req.params.id);
    console.log('Answers received:', answers ? answers.length : 0);
    
    const testAttempt = await TestAttempt.findById(req.params.id)
      .populate('questions.question');

    if (!testAttempt) {
      console.log('Test attempt not found');
      return res.status(404).json({
        success: false,
        message: 'Test not found. Please generate a new test.'
      });
    }

    console.log('Test status:', testAttempt.status);
    console.log('Test student:', testAttempt.student);
    console.log('Request user:', req.user.id);

    // Check authorization
    if (testAttempt.student.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Check if already submitted
    if (testAttempt.status !== 'in-progress') {
      console.log('Test already submitted or evaluated');
      return res.status(400).json({
        success: false,
        message: 'Test has already been submitted. Check your test results.'
      });
    }

    // Update answers if provided
    if (answers && Array.isArray(answers)) {
      console.log('Processing answers...');
      for (const answerObj of answers) {
        const questionIndex = testAttempt.questions.findIndex(
          q => {
            const qId = q.question?._id || q.question;
            return qId.toString() === answerObj.questionId;
          }
        );
        
        if (questionIndex !== -1) {
          testAttempt.questions[questionIndex].studentAnswer = answerObj.studentAnswer;
          console.log(`Updated answer for question ${questionIndex}`);
        } else {
          console.log(`Question not found for ID: ${answerObj.questionId}`);
        }
      }
    }

    // Mark as submitted
    testAttempt.submittedAt = new Date();
    testAttempt.status = 'submitted';
    await testAttempt.save();

    // Evaluate test
    await evaluateTest(testAttempt._id);

    // Get updated test with results
    const evaluatedTest = await TestAttempt.findById(testAttempt._id)
      .populate('questions.question')
      .populate('leaveRequest');

    res.status(200).json({
      success: true,
      message: 'Test submitted and evaluated successfully',
      data: evaluatedTest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting test',
      error: error.message
    });
  }
};

/**
 * Helper function to evaluate test
 */
const evaluateTest = async (testAttemptId) => {
  try {
    const testAttempt = await TestAttempt.findById(testAttemptId)
      .populate('questions.question');

    // Evaluate each question
    for (let i = 0; i < testAttempt.questions.length; i++) {
      const questionAttempt = testAttempt.questions[i];
      const question = questionAttempt.question;

      if (question.type === 'mcq') {
        // Evaluate MCQ
        const isCorrect = questionAttempt.studentAnswer === question.correctAnswer;
        questionAttempt.isCorrect = isCorrect;
        questionAttempt.pointsEarned = isCorrect ? question.points : 0;
      } else if (question.type === 'coding') {
        // Simple coding evaluation (check if output matches expected)
        // In production, you would run code in a sandbox
        let passedTests = 0;
        const totalTests = question.testCases.length;

        // For now, just checking if answer is not empty
        // You can integrate code execution services like Judge0, Sphere Engine, etc.
        if (questionAttempt.studentAnswer && questionAttempt.studentAnswer.trim().length > 0) {
          passedTests = totalTests; // Simplified for demo
        }

        const percentage = (passedTests / totalTests) * 100;
        questionAttempt.isCorrect = percentage >= 50;
        questionAttempt.pointsEarned = Math.floor((percentage / 100) * question.points);
      }
    }

    // Update status and calculate score
    testAttempt.status = 'evaluated';
    await testAttempt.save();

    // Update leave request based on test result
    const leaveRequest = await LeaveRequest.findById(testAttempt.leaveRequest);
    if (leaveRequest) {
      leaveRequest.testScore = testAttempt.score;
      leaveRequest.testPassed = testAttempt.passed;

      if (testAttempt.result === 'approved') {
        leaveRequest.status = 'approved';
        leaveRequest.approvedAt = new Date();
      } else if (testAttempt.result === 'retest') {
        leaveRequest.status = 'retest';
      } else {
        leaveRequest.status = 'rejected';
        leaveRequest.rejectedAt = new Date();
        leaveRequest.rejectionReason = 'Failed to achieve minimum test score';
      }

      await leaveRequest.save();
    }

    return testAttempt;
  } catch (error) {
    console.error('Error evaluating test:', error);
    throw error;
  }
};

/**
 * @desc    Get all test attempts (Admin)
 * @route   GET /api/tests
 * @access  Private (Admin)
 */
const getAllTestAttempts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const testAttempts = await TestAttempt.find()
      .populate('student', 'name email rollNumber department')
      .populate('leaveRequest')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await TestAttempt.countDocuments();

    res.status(200).json({
      success: true,
      count: testAttempts.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: testAttempts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching test attempts',
      error: error.message
    });
  }
};

/**
 * @desc    Get test statistics
 * @route   GET /api/tests/stats/summary
 * @access  Private (Admin)
 */
const getTestStats = async (req, res) => {
  try {
    const stats = await TestAttempt.aggregate([
      {
        $group: {
          _id: '$result',
          count: { $sum: 1 },
          avgScore: { $avg: '$score' }
        }
      }
    ]);

    const total = await TestAttempt.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        total,
        byResult: stats
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching test statistics',
      error: error.message
    });
  }
};

module.exports = {
  generateTest,
  getTestAttempt,
  submitAnswer,
  submitTest,
  getAllTestAttempts,
  getTestStats
};
