const express = require('express');
const productController = require('../controllers/product.controller');
const ProductValidator = require('../validators/product.validator');
const ValidationMiddleware = require('../../../shared/middlewares/validation.middleware');
const AuthMiddleware = require('../../auth/middlewares/auth.middleware');

const router = express.Router();

// Public routes
router.get(
  '/',
  ProductValidator.queryFilters(),
  ValidationMiddleware.validate,
  productController.getAllProducts
);

router.get(
  '/:id',
  ProductValidator.getProduct(),
  ValidationMiddleware.validate,
  productController.getProduct
);

// Protected routes (require authentication)
router.use(AuthMiddleware.authenticate);

// Get my products
router.get(
  '/my/products',
  ProductValidator.queryFilters(),
  ValidationMiddleware.validate,
  productController.getMyProducts
);

// Create product
router.post(
  '/',
  ProductValidator.createProduct(),
  ValidationMiddleware.validate,
  productController.createProduct
);

// Update product
router.put(
  '/:id',
  ProductValidator.updateProduct(),
  ValidationMiddleware.validate,
  productController.updateProduct
);

// Toggle product status
router.patch(
  '/:id/toggle-status',
  ProductValidator.getProduct(),
  ValidationMiddleware.validate,
  productController.toggleStatus
);

// Delete product
router.delete(
  '/:id',
  ProductValidator.getProduct(),
  ValidationMiddleware.validate,
  productController.deleteProduct
);

module.exports = router;