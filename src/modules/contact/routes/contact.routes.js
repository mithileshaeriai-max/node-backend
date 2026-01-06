const express = require('express');
const contactController = require('../controllers/contact.controller');
const contactValidation = require('../validators/contact.validation');
const { validate } = require('../../../shared/middlewares/validation.middleware');
const AuthMiddleware = require('../../auth/middlewares/auth.middleware');

const router = express.Router();

//Public route (NO auth)
router.post(
  '/',
  contactValidation.create,
  validate,
  contactController.createContact
);

// Protected routes
router.get(
  '/',
  AuthMiddleware.authenticate,
  contactValidation.list,
  validate,
  contactController.getContacts
);

router.get(
  '/:id',
  AuthMiddleware.authenticate,
  contactValidation.getById,
  validate,
  contactController.getContactById
);

router.patch(
  '/:id',
  AuthMiddleware.authenticate,
  contactValidation.update,
  validate,
  contactController.updateContact
);

router.delete(
  '/:id',
  AuthMiddleware.authenticate,
  contactValidation.delete,
  validate,
  contactController.deleteContact
);

module.exports = router;
