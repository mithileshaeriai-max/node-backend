const { body } = require('express-validator');

class AuthValidator {
  static register() {
    return [
      body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email is required'),
      body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters'),
      body('firstName')
        .trim()
        .notEmpty()
        .withMessage('First name is required'),
      body('lastName')
        .trim()
        .notEmpty()
        .withMessage('Last name is required'),
      body('phone')
        .optional()
        .trim(),
    ];
  }

  static login() {
    return [
      body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email is required'),
      body('password')
        .notEmpty()
        .withMessage('Password is required'),
    ];
  }
}

module.exports = AuthValidator;