const userService = require('../services/user.service');
const ResponseUtil = require('../../../shared/utils/response.util');
const { HTTP_STATUS } = require('../../../shared/constants/http.constants');

class UserController {
  async getProfile(req, res, next) {
    try {
      const user = await userService.getProfile(req.user.id);
      return ResponseUtil.success(res, HTTP_STATUS.OK, 'Profile retrieved', user);
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const updatedUser = await userService.updateProfile(req.user.id, req.body);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Profile updated successfully',
        updatedUser
      );
    } catch (error) {
      next(error);
    }
  }

  async changePassword(req, res, next) {
    try {
      const result = await userService.changePassword(req.user.id, req.body);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        result.message
      );
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();