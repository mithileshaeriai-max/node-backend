const ResponseUtil = require('../utils/response.util');
const { HTTP_STATUS } = require('../constants/http.constants');

class ErrorMiddleware {
  static handle(err, req, res, next) {
    console.error('Error:', err);

    const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
    const message = err.message || 'Something went wrong';

    return ResponseUtil.error(res, statusCode, message);
  }

  static notFound(req, res, next) {
    return ResponseUtil.error(
      res,
      HTTP_STATUS.NOT_FOUND,
      `Route ${req.originalUrl} not found`
    );
  }
}

module.exports = ErrorMiddleware;