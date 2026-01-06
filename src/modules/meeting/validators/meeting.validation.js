const { body, query, param } = require('express-validator');

const meetingValidation = {
  create: [
    body('contactId')
      .optional()
      .isUUID().withMessage('Invalid contact ID'),
    
    body('meetingType')
      .notEmpty().withMessage('Meeting type is required')
      .isIn(['DEMO', 'INTERVIEW', 'SUPPORT']).withMessage('Invalid meeting type'),
    
    body('prefillData')
      .optional()
      .isObject().withMessage('Prefill data must be an object'),
    
    body('prefillData.name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    
    body('prefillData.email')
      .optional()
      .trim()
      .isEmail().withMessage('Invalid email format')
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
      .isIn(['PENDING', 'SCHEDULED', 'CANCELLED', 'COMPLETED'])
      .withMessage('Invalid status'),
    
    query('meetingType')
      .optional()
      .isIn(['DEMO', 'INTERVIEW', 'SUPPORT'])
      .withMessage('Invalid meeting type'),
    
    query('contactId')
      .optional()
      .isUUID().withMessage('Invalid contact ID')
  ],

  updateStatus: [
    param('id')
      .isUUID().withMessage('Invalid meeting ID'),
    
    body('status')
      .notEmpty().withMessage('Status is required')
      .isIn(['PENDING', 'SCHEDULED', 'CANCELLED', 'COMPLETED'])
      .withMessage('Invalid status')
  ],

  getById: [
    param('id')
      .isUUID().withMessage('Invalid meeting ID')
  ],

  cancel: [
    param('id')
      .isUUID().withMessage('Invalid meeting ID')
  ],

  delete: [
    param('id')
      .isUUID().withMessage('Invalid meeting ID')
  ]
};

module.exports = meetingValidation;