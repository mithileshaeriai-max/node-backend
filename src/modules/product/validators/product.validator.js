const { body, query, param } = require('express-validator');

class ProductValidator {
  static createProduct() {
    return [
      body('name')
        .trim()
        .notEmpty()
        .withMessage('Product name is required')
        .isLength({ min: 3, max: 200 })
        .withMessage('Product name must be between 3 and 200 characters'),
      
      body('description')
        .optional()
        .trim()
        .isLength({ max: 5000 })
        .withMessage('Description cannot exceed 5000 characters'),
      
      body('price')
        .notEmpty()
        .withMessage('Price is required')
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
      
      body('currency')
        .optional()
        .trim()
        .isIn(['INR', 'USD', 'EUR', 'GBP'])
        .withMessage('Invalid currency'),
      
      body('features')
        .optional()
        .isArray()
        .withMessage('Features must be an array'),
      
      body('images')
        .optional()
        .isArray()
        .withMessage('Images must be an array'),
      
      body('category')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Category cannot exceed 100 characters'),
      
      body('brand')
        .optional()
        .trim()
        .isLength({ max: 100 })
        .withMessage('Brand cannot exceed 100 characters'),
      
      body('stock')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Stock must be a non-negative integer'),
    ];
  }

  static updateProduct() {
    return [
      param('id')
        .isUUID()
        .withMessage('Invalid product ID'),
      
      body('name')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Product name cannot be empty')
        .isLength({ min: 3, max: 200 })
        .withMessage('Product name must be between 3 and 200 characters'),
      
      body('description')
        .optional()
        .trim()
        .isLength({ max: 5000 })
        .withMessage('Description cannot exceed 5000 characters'),
      
      body('price')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Price must be a positive number'),
      
      body('currency')
        .optional()
        .trim()
        .isIn(['INR', 'USD', 'EUR', 'GBP'])
        .withMessage('Invalid currency'),
      
      body('features')
        .optional()
        .isArray()
        .withMessage('Features must be an array'),
      
      body('images')
        .optional()
        .isArray()
        .withMessage('Images must be an array'),
      
      body('stock')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Stock must be a non-negative integer'),
    ];
  }

  static getProduct() {
    return [
      param('id')
        .isUUID()
        .withMessage('Invalid product ID'),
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
      
      query('category')
        .optional()
        .trim(),
      
      query('search')
        .optional()
        .trim(),
      
      query('isActive')
        .optional()
        .isIn(['true', 'false'])
        .withMessage('isActive must be true or false'),
    ];
  }
}

module.exports = ProductValidator;