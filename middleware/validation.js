const { body, validationResult } = require('express-validator');

/**
 * Validation middleware to check for errors
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

/**
 * Registration validation rules
 */
const registerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role')
    .optional()
    .isIn(['student', 'admin']).withMessage('Role must be either student or admin')
];

/**
 * Login validation rules
 */
const loginValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
];

/**
 * Leave request validation rules
 */
const leaveRequestValidation = [
  body('leaveType')
    .notEmpty().withMessage('Leave type is required')
    .isIn(['sick', 'casual', 'emergency', 'personal', 'medical'])
    .withMessage('Invalid leave type'),
  body('startDate')
    .notEmpty().withMessage('Start date is required')
    .isISO8601().withMessage('Invalid start date format'),
  body('endDate')
    .notEmpty().withMessage('End date is required')
    .isISO8601().withMessage('Invalid end date format')
    .custom((endDate, { req }) => {
      if (new Date(endDate) < new Date(req.body.startDate)) {
        throw new Error('End date must be after start date');
      }
      return true;
    }),
  body('reason')
    .trim()
    .notEmpty().withMessage('Reason is required')
    .isLength({ min: 10, max: 500 }).withMessage('Reason must be between 10 and 500 characters')
];

/**
 * Question creation validation rules
 */
const questionValidation = [
  body('type')
    .notEmpty().withMessage('Question type is required')
    .isIn(['mcq', 'coding']).withMessage('Type must be either mcq or coding'),
  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn(['general', 'technical', 'aptitude', 'logical', 'programming'])
    .withMessage('Invalid category'),
  body('difficulty')
    .optional()
    .isIn(['easy', 'medium', 'hard']).withMessage('Difficulty must be easy, medium, or hard'),
  body('question')
    .trim()
    .notEmpty().withMessage('Question text is required'),
  body('points')
    .optional()
    .isInt({ min: 1 }).withMessage('Points must be a positive integer')
];

module.exports = {
  validate,
  registerValidation,
  loginValidation,
  leaveRequestValidation,
  questionValidation
};
