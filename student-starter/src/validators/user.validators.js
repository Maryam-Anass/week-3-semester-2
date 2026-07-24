const { body, param } = require('express-validator');

// =============================================================================
// VALIDATOR 1: validateRegister
// Used by: POST /api/users/register
//
// Each field below is started for you. Complete the validation chain.
// Use .withMessage('...') on every rule with a clear message.
// =============================================================================

const validateRegister = [
  // name: required, trim, min 2 chars, max 50
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    // add the length check here
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),

  // email: required, valid format, normalizeEmail sanitizer
  body('email')
    .notEmpty().withMessage('Email is required'),
    // add the email format check and normalizeEmail here
    isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  // password: required, min 8 chars, must contain at least one uppercase letter
  body('password')
    .notEmpty().withMessage('Password is required')
    // add the length and uppercase checks here
    .isLength({ min: 8 }).withMessage('Password must contain at least 8 characters long')
    .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter'),
  // age: optional - if present must be an integer between 13 and 120
  body('age')
    // add optional() and the integer range check here
    .optional()
    .isInt( {min: 13, max: 120} ).withMessage('Age must be an integer between 13 and 120'),

  // bio: optional - if present max 300 chars, trim
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 300 }).withMessage('Bio cannot exceed 300 characters'),
    // add optional(), trim(), and the length check here

  // role: optional - if present must be 'user' or 'admin'
  body('role')
    .optional()
    .isIn(['user', 'admin']).withMessage('Role must be either user or admin'),
    // add optional() and isIn() here
];

// =============================================================================
// VALIDATOR 2: validateUpdateProfile
// Used by: PUT /api/users/:id/profile
//
// The param rule is done for you. Complete the three body rules.
// =============================================================================

const validateUpdateProfile = [
  param('id')
    .isMongoId().withMessage('Invalid user ID format'),

  // name: optional - if present min 2 chars, max 50, trim
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
    // add optional(), trim(), and length check here

  // bio: optional - if present max 300 chars, trim
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 300 }).withMessage('Bio cannot exceed 300 characters'),
    // add optional(), trim(), and length check here

  // age: optional - if present integer between 13 and 120
  body('age')
    .optional()
    .isInt({ min: 13, max: 120 }).withMessage('Age must be an integer between 13 and 120'),
    // add optional() and integer range check here
];

// =============================================================================
// VALIDATOR 3: validateGetUser
// Used by: GET /api/users/:id
//
// Complete the param rule below.
// =============================================================================

const validateGetUser = [
  param('id')
  .isMongoId().withMessage('Invalid user ID format'),

  // add isMongoId() and the message 'Invalid user ID format' here
];

module.exports = { validateRegister, validateUpdateProfile, validateGetUser };
