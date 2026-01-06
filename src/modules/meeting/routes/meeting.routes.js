const express = require('express');
const meetingController = require('../controllers/meeting.controller');
const webhookController = require('../controllers/webhook.controller');
const meetingValidation = require('../validators/meeting.validation');

const authMiddleware = require('../../auth/middlewares/auth.middleware');
const { validate } = require('../../../shared/middlewares/validation.middleware');

const router = express.Router();

// Webhook route (must be before auth middleware)
router.post(
  '/calendly/webhook',
  webhookController.handleCalendlyWebhook
);

// Public routes
router.post(
  '/',
  meetingValidation.create,
  validate,
  meetingController.createMeeting
);

// Protected routes - Admin
router.get(
  '/',
  authMiddleware.authenticate,
  meetingValidation.list,
  validate,
  meetingController.getMeetings
);

router.get(
  '/:id',
  authMiddleware.authenticate,
  meetingValidation.getById,
  validate,
  meetingController.getMeetingById
);

router.patch(
  '/:id/status',
  authMiddleware.authenticate,
  meetingValidation.updateStatus,
  validate,
  meetingController.updateStatus
);

router.post(
  '/:id/cancel',
  authMiddleware.authenticate,
  meetingValidation.cancel,
  validate,
  meetingController.cancelMeeting
);

router.delete(
  '/:id',
  authMiddleware.authenticate,
  meetingValidation.delete,
  validate,
  meetingController.deleteMeeting
);


router.post(
  '/:id/schedule',
  authMiddleware.authenticate,
  meetingController.scheduleMeeting
);


module.exports = router;