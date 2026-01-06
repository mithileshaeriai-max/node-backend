const productService = require('../services/product.service');
const ResponseUtil = require('../../../shared/utils/response.util');
const { HTTP_STATUS } = require('../../../shared/constants/http.constants');

class ProductController {
  // Create new product
  async createProduct(req, res, next) {
    try {
      const product = await productService.createProduct(req.user.id, req.body);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.CREATED,
        'Product created successfully',
        product
      );
    } catch (error) {
      next(error);
    }
  }

  // Get single product
  async getProduct(req, res, next) {
    try {
      const product = await productService.getProductById(req.params.id);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Product retrieved successfully',
        product
      );
    } catch (error) {
      next(error);
    }
  }

  // Get all products (with filters)
  async getAllProducts(req, res, next) {
    try {
      const filters = {
        page: req.query.page,
        limit: req.query.limit,
        category: req.query.category,
        search: req.query.search,
        isActive: req.query.isActive === 'true' ? true : req.query.isActive === 'false' ? false : undefined,
      };

      const result = await productService.getAllProducts(filters);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Products retrieved successfully',
        result
      );
    } catch (error) {
      next(error);
    }
  }

  // Get my products (company's own products)
  async getMyProducts(req, res, next) {
    try {
      const options = {
        page: req.query.page,
        limit: req.query.limit,
        isActive: req.query.isActive === 'true' ? true : req.query.isActive === 'false' ? false : undefined,
      };

      const products = await productService.getCompanyProducts(req.user.id, options);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Your products retrieved successfully',
        products
      );
    } catch (error) {
      next(error);
    }
  }

  // Update product
  async updateProduct(req, res, next) {
    try {
      const product = await productService.updateProduct(
        req.params.id,
        req.user.id,
        req.body
      );
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Product updated successfully',
        product
      );
    } catch (error) {
      next(error);
    }
  }

  // Delete product
  async deleteProduct(req, res, next) {
    try {
      const result = await productService.deleteProduct(req.params.id, req.user.id);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        result.message
      );
    } catch (error) {
      next(error);
    }
  }

  // Toggle product status (active/inactive)
  async toggleStatus(req, res, next) {
    try {
      const product = await productService.toggleProductStatus(
        req.params.id,
        req.user.id
      );
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Product status updated successfully',
        product
      );
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProductController();