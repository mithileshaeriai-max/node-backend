const { body, query, param } = require('express-validator');

const contactValidation = {
  create: [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),

    body('email')
      .optional()
      .trim()
      .isEmail().withMessage('Invalid email format')
      .normalizeEmail(),

    body('phone')
      .trim()
      .notEmpty().withMessage('Phone is required')
      .matches(/^[\d\s\-\+\(\)]+$/).withMessage('Invalid phone number format'),

    body('message')
      .optional()
      .trim()
      .isLength({ max: 1000 }).withMessage('Message too long (max 1000 chars)'),

    body('company')
      .optional()
      .trim()
      .isLength({ max: 100 }).withMessage('Company name too long'),

    body('source')
      .optional()
      .isIn(['website', 'landing_page']).withMessage('Invalid source')
  ],

  list: [
    query('page')
      .optional()
      .isInt({ min: 1 }).withMessage('Page must be positive integer'),

    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 }).withMessage('Limit must be 1-100'),

    query('status')
      .optional()
      .isIn(['NEW', 'CONTACTED', 'CLOSED']).withMessage('Invalid status'),

    query('source')
      .optional()
      .isIn(['website', 'landing_page']).withMessage('Invalid source')
  ],

  update : [
    param('id')
      .notEmpty().withMessage('Contact ID is required'),

    // email update NOT allowed
    body('email')
      .not()
      .exists()
      .withMessage('Email cannot be updated'),

    body('name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Name must be 2-100 characters'),

    body('phone')
      .optional()
      .trim()
      .matches(/^[\d\s\-\+\(\)]+$/)
      .withMessage('Invalid phone number format'),

    body('message')
      .optional()
      .trim()
      .isLength({ max: 1000 })
      .withMessage('Message too long (max 1000 chars)'),

    body('company')
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage('Company name too long'),

    body('source')
      .optional()
      .isIn(['website', 'landing_page'])
      .withMessage('Invalid source'),
  ],

  getById: [
    param('id')
      .isUUID().withMessage('Invalid contact ID')
  ],

  delete: [
    param('id')
      .isUUID().withMessage('Invalid contact ID')
  ]
};

module.exports = contactValidation;