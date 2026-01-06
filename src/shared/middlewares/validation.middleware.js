const { validationResult } = require('express-validator');
const ResponseUtil = require('../utils/response.util');
const { HTTP_STATUS } = require('../constants/http.constants');

class ValidationMiddleware {
  static validate(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map(err => ({
          field: err.path,
          message: err.msg
        }))
      });
    }
    next();
  }
}

module.exports = ValidationMiddleware;