const productRepository = require('../repositories/product.repository');

class ProductService {
  // Create new product
  async createProduct(companyId, productData) {
    const { name, description, price, currency, features, images, category, brand, stock } = productData;

    // Validate features and images are arrays if provided
    if (features && !Array.isArray(features)) {
      throw { statusCode: 400, message: 'Features must be an array' };
    }

    if (images && !Array.isArray(images)) {
      throw { statusCode: 400, message: 'Images must be an array' };
    }

    const product = await productRepository.create({
      name,
      description,
      price,
      currency: currency || 'INR',
      features: features || [],
      images: images || [],
      category,
      brand,
      stock: stock || 0,
      companyId,
    });

    return product;
  }

  // Get product by ID
  async getProductById(id) {
    const product = await productRepository.findById(id);

    if (!product) {
      throw { statusCode: 404, message: 'Product not found' };
    }

    return product;
  }

  // Get all products with pagination and filters
  async getAllProducts(filters) {
    const { page = 1, limit = 10, ...otherFilters } = filters;

    const skip = (page - 1) * limit;
    const take = parseInt(limit);

    const products = await productRepository.findAll({
      ...otherFilters,
      skip,
      take,
    });

    const total = await productRepository.count(otherFilters);

    return {
      products,
      pagination: {
        total,
        page: parseInt(page),
        limit: take,
        totalPages: Math.ceil(total / take),
      },
    };
  }

  // Get company's products
  async getCompanyProducts(companyId, options) {
    const { page = 1, limit = 10, isActive } = options;

    const skip = (page - 1) * limit;
    const take = parseInt(limit);

    const products = await productRepository.findByCompany(companyId, {
      skip,
      take,
      isActive,
    });

    return products;
  }

  // Update product
  async updateProduct(id, companyId, updateData) {
    // Check if product exists and belongs to company
    const existingProduct = await productRepository.findById(id);

    if (!existingProduct) {
      throw { statusCode: 404, message: 'Product not found' };
    }

    if (existingProduct.companyId !== companyId) {
      throw { statusCode: 403, message: 'You can only update your own products' };
    }

    // Validate arrays if provided
    if (updateData.features && !Array.isArray(updateData.features)) {
      throw { statusCode: 400, message: 'Features must be an array' };
    }

    if (updateData.images && !Array.isArray(updateData.images)) {
      throw { statusCode: 400, message: 'Images must be an array' };
    }

    const updatedProduct = await productRepository.update(id, companyId, updateData);

    return updatedProduct;
  }

  // Delete product
  async deleteProduct(id, companyId) {
    // Check if product exists and belongs to company
    const existingProduct = await productRepository.findById(id);

    if (!existingProduct) {
      throw { statusCode: 404, message: 'Product not found' };
    }

    if (existingProduct.companyId !== companyId) {
      throw { statusCode: 403, message: 'You can only delete your own products' };
    }

    await productRepository.delete(id, companyId);

    return { message: 'Product deleted successfully' };
  }

  // Toggle product active status
  async toggleProductStatus(id, companyId) {
    const product = await productRepository.findById(id);

    if (!product) {
      throw { statusCode: 404, message: 'Product not found' };
    }

    if (product.companyId !== companyId) {
      throw { statusCode: 403, message: 'You can only update your own products' };
    }

    const updatedProduct = await productRepository.update(id, companyId, {
      isActive: !product.isActive,
    });

    return updatedProduct;
  }
}

module.exports = new ProductService();