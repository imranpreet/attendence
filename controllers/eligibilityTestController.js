// Real: Check eligibility status
exports.checkEligibilityStatus = async (req, res) => {
  try {
    const studentId = req.user._id;
    // Find the latest evaluated test for this student
    const latestTest = await require('../models/EligibilityTest')
      .findOne({ student: studentId, status: 'evaluated' })
      .sort({ submittedAt: -1 });

    // If no test exists, always allow test (not eligible yet)
    if (!latestTest) {
      return res.json({ eligible: false, testPassed: false, score: 0, canTakeTest: true });
    }
    // If test is passed, eligible
    if (latestTest.passed) {
      return res.json({ eligible: true, testPassed: true, score: latestTest.score, canTakeTest: false });
    }
    // If test is not passed, allow retake
    return res.json({ eligible: false, testPassed: false, score: latestTest.score, canTakeTest: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Placeholder: Cancel active test
exports.cancelActiveTest = async (req, res) => {
  try {
    // You can implement your own logic here
    res.json({ status: 'ok', message: 'Cancel active test placeholder.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const EligibilityTest = require('../models/EligibilityTest');
const Question = require('../models/Question');
const mongoose = require('mongoose');

/* =========================
   START ELIGIBILITY TEST
========================= */
exports.startEligibilityTest = async (req, res) => {
  try {
    const studentId = req.user._id;
    const studentYear = req.user.year;

    if (studentYear === 3) {
      return res.status(400).json({ error: 'Eligibility test not available for 3rd year students' });
    }


    // Cancel any active test before starting a new one
    const existingTest = await EligibilityTest.findOne({
      student: studentId,
      status: 'in-progress',
      expiresAt: { $gt: new Date() }
    });

    if (existingTest) {
      existingTest.status = 'cancelled';
      await existingTest.save();
    }


    // Select all active MCQ and coding questions for the student's year
    const mcqQuestions = await Question.find({
      type: 'mcq',
      year: studentYear,
      isActive: true
    });

    const codingQuestions = await Question.find({
      type: 'coding',
      year: studentYear,
      isActive: true
    });

    const allQuestions = [...mcqQuestions, ...codingQuestions];

    const totalPoints = allQuestions.reduce((sum, q) => sum + q.points, 0);

    const test = await EligibilityTest.create({
      student: studentId,
      questions: allQuestions.map(q => ({
        question: q._id,
        studentAnswer: '',
        isCorrect: false,
        pointsEarned: 0
      })),
      totalPoints,
      status: 'in-progress',
      expiresAt: new Date(Date.now() + 30 * 60 * 1000)
    });

    res.json({
      testId: test._id,
      expiresAt: test.expiresAt,
      totalPoints,
      questions: allQuestions.map(q => ({
        _id: q._id,
        type: q.type,
        question: q.question,
        options: q.options || [],
        points: q.points
      }))
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =========================
   SUBMIT ELIGIBILITY TEST
========================= */
exports.submitEligibilityTest = async (req, res) => {
  try {
    const { testId } = req.params;
    const { answers } = req.body;
    const studentId = req.user?._id;

    // Debug logging
    console.log('submitEligibilityTest called');
    console.log('testId:', testId);
    console.log('studentId:', studentId);
    console.log('answers:', answers);
    if (!studentId) {
      console.error('No studentId found on req.user:', req.user);
      return res.status(401).json({ error: 'Unauthorized: No studentId' });
    }
    if (!Array.isArray(answers)) {
      console.error('Answers is not an array:', answers);
      return res.status(400).json({ error: 'Answers must be an array' });
    }

    const test = await EligibilityTest.findOne({
      _id: testId,
      student: studentId,
      status: 'in-progress'
    }).populate('questions.question');

    if (!test) {
      console.error('Active test not found for testId:', testId, 'studentId:', studentId);
      return res.status(404).json({ error: 'Active test not found' });
    }

    let correct = 0;
    let attempted = 0;
    let pointsEarned = 0;

    test.questions.forEach(tq => {
      const q = tq.question;
      const submitted = answers.find(a => a.questionId === q._id.toString());

      if (!submitted || !submitted.answer) {
        tq.studentAnswer = '';
        tq.isCorrect = false;
        tq.pointsEarned = 0;
        return;
      }

      attempted++;
      tq.studentAnswer = submitted.answer;

      // MCQ evaluation
      if (q.type === 'mcq') {
        if (submitted.answer === q.correctAnswer) {
          tq.isCorrect = true;
          tq.pointsEarned = q.points;
          correct++;
          pointsEarned += q.points;
        } else {
          tq.isCorrect = false;
          tq.pointsEarned = 0;
        }
      }

      // Coding evaluation (basic)
      if (q.type === 'coding') {
        if (submitted.answer.trim().length > 0) {
          tq.isCorrect = true;
          tq.pointsEarned = q.points;
          correct++;
          pointsEarned += q.points;
        } else {
          tq.isCorrect = false;
          tq.pointsEarned = 0;
        }
      }
    });

    const totalQuestions = test.questions.length;
    const score = Math.round((correct / totalQuestions) * 100);

    test.score = score;
    test.pointsEarned = pointsEarned;
    test.passed = score >= 80;
    test.status = 'evaluated';
    test.submittedAt = new Date();

    await test.save();

    res.json({
      score,
      passed: test.passed,
      pointsEarned,
      totalPoints: test.totalPoints,
      correctAnswers: correct,
      wrongAnswers: attempted - correct,
      notAttempted: totalQuestions - attempted,
      questions: test.questions.map(q => ({
        question: q.question.question,
        type: q.question.type,
        options: q.question.options || [],
        correctAnswer: q.question.correctAnswer || '',
        studentAnswer: q.studentAnswer,
        isCorrect: q.isCorrect,
        pointsEarned: q.pointsEarned,
        points: q.question.points
      })),
      message: test.passed
        ? '🎉 Congratulations! You passed the eligibility test.'
        : '❌ You scored below 80%. Please try again.'
    });

  } catch (err) {
    console.error('SUBMIT ERROR:', err);
    res.status(500).json({ error: err.message });
  }
};

/* =========================
   GET TEST DETAILS
========================= */
exports.getEligibilityTestDetails = async (req, res) => {
  try {
    const { testId } = req.params;
    const studentId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(testId)) {
      return res.status(400).json({ error: 'Invalid test ID' });
    }

    const test = await EligibilityTest.findOne({
      _id: testId,
      student: studentId
    }).populate('questions.question');

    if (!test) return res.status(404).json({ error: 'Test not found' });

    res.json({
      testId: test._id,
      score: test.score,
      passed: test.passed,
      pointsEarned: test.pointsEarned,
      totalPoints: test.totalPoints,
      status: test.status,
      submittedAt: test.submittedAt,
      questions: test.questions.map(q => ({
        question: q.question.question,
        studentAnswer: q.studentAnswer,
        correctAnswer: q.question.correctAnswer || '',
        isCorrect: q.isCorrect,
        pointsEarned: q.pointsEarned
      }))
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
