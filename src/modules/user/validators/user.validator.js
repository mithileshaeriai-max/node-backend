const { body } = require('express-validator');

class UserValidator {
  static updateProfile() {
    return [
      body('firstName')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('First name cannot be empty'),
      body('lastName')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Last name cannot be empty'),
      body('phone')
        .optional()
        .trim(),
      body('avatar')
        .optional()
        .trim(),
    ];
  }

  static changePassword() {
    return [
      body('currentPassword')
        .notEmpty()
        .withMessage('Current password is required'),
      body('newPassword')
        .isLength({ min: 6 })
        .withMessage('New password must be at least 6 characters'),
    ];
  }
}

module.exports = UserValidator;