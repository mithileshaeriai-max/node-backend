const JwtUtil = require('../../../shared/utils/jwt.util');
const authService = require('../services/auth.service');
const ResponseUtil = require('../../../shared/utils/response.util');
const { HTTP_STATUS } = require('../../../shared/constants/http.constants');

class AuthMiddleware {
  static async authenticate(req, res, next) {
    try {
      const token = req.headers.authorization?.split(' ')[1];

      if (!token) {
        return ResponseUtil.error(
          res,
          HTTP_STATUS.UNAUTHORIZED,
          'Authentication token required'
        );
      }

      const decoded = JwtUtil.verify(token);
      const user = await authService.validateToken(decoded.userId);

      req.user = user;
      next();
    } catch (error) {
      return ResponseUtil.error(
        res,
        HTTP_STATUS.UNAUTHORIZED,
        'Invalid or expired token'
      );
    }
  }

  static authorize(...roles) {
    return (req, res, next) => {
      if (!roles.includes(req.user.role)) {
        return ResponseUtil.error(
          res,
          HTTP_STATUS.FORBIDDEN,
          'Access denied. Insufficient permissions'
        );
      }
      next();
    };
  }
}

module.exports = AuthMiddleware;