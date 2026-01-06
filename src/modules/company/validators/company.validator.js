const { body, query, param } = require('express-validator');

class CompanyValidator {
  static createCompany() {
    return [
      body('name')
        .trim()
        .notEmpty()
        .withMessage('Company name is required')
        .isLength({ min: 3, max: 200 })
        .withMessage('Company name must be between 3 and 200 characters'),
      
      body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid company email is required'),
      
      body('phone')
        .optional()
        .trim()
        .isMobilePhone('any')
        .withMessage('Invalid phone number'),
      
      body('website')
        .optional()
        .trim()
        .isURL()
        .withMessage('Invalid website URL'),
      
      body('description')
        .optional()
        .trim()
        .isLength({ max: 5000 })
        .withMessage('Description cannot exceed 5000 characters'),
      
      body('address')
        .optional()
        .trim(),
      
      body('city')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('City name cannot exceed 100 characters'),
      
      body('state')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('State name cannot exceed 100 characters'),
      
      body('country')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Country name cannot exceed 100 characters'),
      
      body('pincode')
        .optional()
        .trim()
        .isLength({ min: 4, max: 10 })
        .withMessage('Invalid pincode'),
      
      body('gst')
        .optional()
        .trim()
        .matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/)
        .withMessage('Invalid GST number format'),
      
      body('pan')
        .optional()
        .trim()
        .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/)
        .withMessage('Invalid PAN number format'),
      
      body('establishedYear')
        .optional()
        .isInt({ min: 1800, max: new Date().getFullYear() })
        .withMessage('Invalid established year'),
      
      body('employeeCount')
        .optional()
        .trim()
        .isIn(['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'])
        .withMessage('Invalid employee count range'),
      
      body('industry')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Industry cannot exceed 100 characters'),
    ];
  }

  static updateCompany() {
    return [
      param('id')
        .isUUID()
        .withMessage('Invalid company ID'),
      
      body('name')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Company name cannot be empty')
        .isLength({ min: 3, max: 200 })
        .withMessage('Company name must be between 3 and 200 characters'),
      
      body('email')
        .optional()
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email is required'),
      
      body('phone')
        .optional()
        .trim()
        .isMobilePhone('any')
        .withMessage('Invalid phone number'),
      
      body('website')
        .optional()
        .trim()
        .isURL()
        .withMessage('Invalid website URL'),
      
      body('description')
        .optional()
        .trim()
        .isLength({ max: 5000 })
        .withMessage('Description cannot exceed 5000 characters'),
      
      body('gst')
        .optional()
        .trim()
        .matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/)
        .withMessage('Invalid GST number format'),
      
      body('pan')
        .optional()
        .trim()
        .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/)
        .withMessage('Invalid PAN number format'),
      
      body('employeeCount')
        .optional()
        .trim()
        .isIn(['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'])
        .withMessage('Invalid employee count range'),
    ];
  }

  static getCompany() {
    return [
      param('id')
        .isUUID()
        .withMessage('Invalid company ID'),
    ];
  }

  static queryFilters() {
    return [
      query('page')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Page must be a positive integer'),
      
      query('limit')
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage('Limit must be between 1 and 100'),
      
      query('industry')
        .optional()
        .trim(),
      
      query('city')
        .optional()
        .trim(),
      
      query('search')
        .optional()
        .trim(),
      
      query('isVerified')
        .optional()
        .isIn(['true', 'false'])
        .withMessage('isVerified must be true or false'),
      
      query('isActive')
        .optional()
        .isIn(['true', 'false'])
        .withMessage('isActive must be true or false'),
    ];
  }
}

module.exports = CompanyValidator;