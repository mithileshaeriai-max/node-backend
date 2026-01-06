const authService = require('../services/auth.service');
const ResponseUtil = require('../../../shared/utils/response.util');
const { HTTP_STATUS } = require('../../../shared/constants/http.constants');
const jwt = require('jsonwebtoken');

class AuthController {


  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      return ResponseUtil.success(res, {
        statusCode: HTTP_STATUS.CREATED,
        message: 'User registered successfully',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      return ResponseUtil.success(res, {
        statusCode: HTTP_STATUS.OK,
        message: 'Login successful',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  //  Google OAuth Callback
  async googleCallback(req, res, next) {
    try {
      // User is authenticated by Passport
      const user = req.user;

      // Generate JWT token
      const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      // Redirect to frontend with token
      res.redirect(`${process.env.FRONTEND_URL}/auth/success?token=${token}`);
    } catch (error) {
      console.error('Google callback error:', error);
      res.redirect(`${process.env.FRONTEND_URL}/auth/error`);
    }
  }

  // Get Current User
  async getCurrentUser(req, res, next) {
    try {
      const { password, ...userWithoutPassword } = req.user;

      return res.status(200).json({
        success: true,
        message: 'User retrieved successfully',
        data: userWithoutPassword,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();