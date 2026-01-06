const express = require('express');
const authController = require('../controllers/auth.controller');
const AuthValidator = require('../validators/auth.validator');
const ValidationMiddleware = require('../../../shared/middlewares/validation.middleware');
const AuthMiddleware = require('../middlewares/auth.middleware')

const router = express.Router();
const passport = require('passport');


router.post(
  '/register',
  AuthValidator.register(),
  ValidationMiddleware.validate,
  authController.register
);

router.post(
  '/login',
  AuthValidator.login(),
  ValidationMiddleware.validate,
  authController.login
);

// ⭐ ADD THESE GOOGLE OAUTH ROUTES
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get(
  '/google/callback',
  passport.authenticate('google', {
    failureRedirect: `${process.env.FRONTEND_URL}/login`,
    session: false,
  }),
  authController.googleCallback
);

// ⭐ ADD THIS PROTECTED ROUTE
router.get(
  '/me',
  AuthMiddleware.authenticate,
  authController.getCurrentUser
);

module.exports = router;