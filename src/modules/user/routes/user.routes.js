const express = require('express');
const userController = require('../controllers/user.controller');
const UserValidator = require('../validators/user.validator');
const ValidationMiddleware = require('../../../shared/middlewares/validation.middleware');
const AuthMiddleware = require('../../auth/middlewares/auth.middleware');

const router = express.Router();

router.get(
  '/profile',
  AuthMiddleware.authenticate,
  userController.getProfile
);

router.put(
  '/profile',
  AuthMiddleware.authenticate,
  UserValidator.updateProfile(),
  ValidationMiddleware.validate,
  userController.updateProfile
);

router.put(
  '/change-password',
  AuthMiddleware.authenticate,
  UserValidator.changePassword(),
  ValidationMiddleware.validate,
  userController.changePassword
);

module.exports = router;