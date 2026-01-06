const express = require('express');
const companyController = require('../controllers/company.controller');
const CompanyValidator = require('../validators/company.validator');
const ValidationMiddleware = require('../../../shared/middlewares/validation.middleware');
const AuthMiddleware = require('../../auth/middlewares/auth.middleware');

const router = express.Router();

// Public routes
router.get(
  '/',
  CompanyValidator.queryFilters(),
  ValidationMiddleware.validate,
  companyController.getAllCompanies
);

router.get(
  '/:id',
  CompanyValidator.getCompany(),
  ValidationMiddleware.validate,
  companyController.getCompany
);

router.get(
  '/:id/stats',
  CompanyValidator.getCompany(),
  ValidationMiddleware.validate,
  companyController.getCompanyStats
);

// Protected routes (require authentication)
router.use(AuthMiddleware.authenticate);

// Get my company
router.get(
  '/my/company',
  companyController.getMyCompany
);

// Create company
router.post(
  '/',
  CompanyValidator.createCompany(),
  ValidationMiddleware.validate,
  companyController.createCompany
);

// Update company
router.put(
  '/:id',
  CompanyValidator.updateCompany(),
  ValidationMiddleware.validate,
  companyController.updateCompany
);

// Toggle company status
router.patch(
  '/:id/toggle-status',
  CompanyValidator.getCompany(),
  ValidationMiddleware.validate,
  companyController.toggleStatus
);

// Delete company
router.delete(
  '/:id',
  CompanyValidator.getCompany(),
  ValidationMiddleware.validate,
  companyController.deleteCompany
);

module.exports = router;