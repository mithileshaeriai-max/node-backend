const prisma = require('../../../shared/config/database');

class ProductRepository {
  // Create new product
  async create(productData) {
    return await prisma.product.create({
      data: productData,
      include: {
        company: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  // Find product by ID
  async findById(id) {
    return await prisma.product.findUnique({
      where: { id },
      include: {
        company: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  // Find all products with filters
  async findAll(filters = {}) {
    const { companyId, category, isActive, search, skip, take } = filters;

    const where = {};

    if (companyId) where.companyId = companyId;
    if (category) where.category = category;
    if (isActive !== undefined) where.isActive = isActive;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
      ];
    }

    return await prisma.product.findMany({
      where,
      include: {
        company: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      skip: skip || 0,
      take: take || 10,
      orderBy: { createdAt: 'desc' },
    });
  }

  // Count products with filters
  async count(filters = {}) {
    const { companyId, category, isActive, search } = filters;

    const where = {};

    if (companyId) where.companyId = companyId;
    if (category) where.category = category;
    if (isActive !== undefined) where.isActive = isActive;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    return await prisma.product.count({ where });
  }

  // Update product
  async update(id, companyId, updateData) {
    return await prisma.product.update({
      where: { 
        id,
        companyId, // Ensure product belongs to this company
      },
      data: updateData,
      include: {
        company: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  // Delete product
  async delete(id, companyId) {
    return await prisma.product.delete({
      where: { 
        id,
        companyId, // Ensure product belongs to this company
      },
    });
  }

  // Get products by company
  async findByCompany(companyId, options = {}) {
    const { skip, take, isActive } = options;

    const where = { companyId };
    if (isActive !== undefined) where.isActive = isActive;

    return await prisma.product.findMany({
      where,
      skip: skip || 0,
      take: take || 10,
      orderBy: { createdAt: 'desc' },
    });
  }
}

module.exports = new ProductRepository();