const { body } = require('express-validator');

/**
 * Validation rules for User Registration
 */
const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters long'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('profileDetails.age')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Age must be a positive integer'),
  body('profileDetails.weight')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Weight must be a positive number'),
  body('profileDetails.height')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Height must be a positive number')
];

/**
 * Validation rules for User Login
 */
const loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

module.exports = {
  registerValidation,
  loginValidation,
  userRegisterValidation: registerValidation,
  userLoginValidation: loginValidation
};

