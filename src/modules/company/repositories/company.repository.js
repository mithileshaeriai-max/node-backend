const prisma = require('../../../shared/config/database');

class CompanyRepository {
  // Create company
  async create(companyData) {
    return await prisma.company.create({
      data: companyData,
      include: {
        owner: {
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

  // Find company by ID
  async findById(id) {
    return await prisma.company.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
        products: {
          select: {
            id: true,
            name: true,
            price: true,
            category: true,
            isActive: true,
          },
          where: { isActive: true },
          take: 5,
        },
      },
    });
  }

  // Find company by owner ID
  async findByOwnerId(ownerId) {
    return await prisma.company.findUnique({
      where: { ownerId },
      include: {
        owner: {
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

  // Find company by email
  async findByEmail(email) {
    return await prisma.company.findUnique({
      where: { email },
    });
  }

  // Find company by GST
  async findByGst(gst) {
    return await prisma.company.findUnique({
      where: { gst },
    });
  }

  // Get all companies with filters
  async findAll(filters = {}) {
    const { industry, city, isVerified, isActive, search, skip, take } = filters;

    const where = {};

    if (industry) where.industry = industry;
    if (city) where.city = city;
    if (isVerified !== undefined) where.isVerified = isVerified;
    if (isActive !== undefined) where.isActive = isActive;
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { industry: { contains: search, mode: 'insensitive' } },
      ];
    }

    return await prisma.company.findMany({
      where,
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        _count: {
          select: { products: true },
        },
      },
      skip: skip || 0,
      take: take || 10,
      orderBy: { createdAt: 'desc' },
    });
  }

  // Count companies
  async count(filters = {}) {
    const { industry, city, isVerified, isActive, search } = filters;

    const where = {};

    if (industry) where.industry = industry;
    if (city) where.city = city;
    if (isVerified !== undefined) where.isVerified = isVerified;
    if (isActive !== undefined) where.isActive = isActive;
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    return await prisma.company.count({ where });
  }

  // Update company
  async update(id, ownerId, updateData) {
    return await prisma.company.update({
      where: { 
        id,
        ownerId, // Ensure company belongs to this owner
      },
      data: updateData,
      include: {
        owner: {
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

  // Delete company
  async delete(id, ownerId) {
    return await prisma.company.delete({
      where: { 
        id,
        ownerId,
      },
    });
  }

  // Get company with products count
  async getCompanyStats(id) {
    return await prisma.company.findUnique({
      where: { id },
      include: {
        _count: {
          select: { 
            products: true,
          },
        },
        products: {
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            price: true,
            category: true,
            createdAt: true,
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });
  }
}

module.exports = new CompanyRepository();