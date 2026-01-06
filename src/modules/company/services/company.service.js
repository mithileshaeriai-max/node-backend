const companyRepository = require('../repositories/company.repository');

class CompanyService {
  // Create company
  async createCompany(ownerId, companyData) {
    // Check if user already has a company
    const existingCompany = await companyRepository.findByOwnerId(ownerId);
    if (existingCompany) {
      throw { 
        statusCode: 400, 
        message: 'You already have a company registered' 
      };
    }

    // Check if email already exists
    const emailExists = await companyRepository.findByEmail(companyData.email);
    if (emailExists) {
      throw { 
        statusCode: 400, 
        message: 'Company email already registered' 
      };
    }

    // Check if GST already exists (if provided)
    if (companyData.gst) {
      const gstExists = await companyRepository.findByGst(companyData.gst);
      if (gstExists) {
        throw { 
          statusCode: 400, 
          message: 'GST number already registered' 
        };
      }
    }

    const company = await companyRepository.create({
      ...companyData,
      ownerId,
    });

    return company;
  }

  // Get company by ID (public view)
  async getCompanyById(id) {
    const company = await companyRepository.findById(id);

    if (!company) {
      throw { statusCode: 404, message: 'Company not found' };
    }

    return company;
  }

  // Get my company (owner view)
  async getMyCompany(ownerId) {
    const company = await companyRepository.findByOwnerId(ownerId);

    if (!company) {
      throw { 
        statusCode: 404, 
        message: 'You have not registered a company yet' 
      };
    }

    return company;
  }

  // Get company with detailed stats
  async getCompanyStats(id) {
    const company = await companyRepository.getCompanyStats(id);

    if (!company) {
      throw { statusCode: 404, message: 'Company not found' };
    }

    return company;
  }

  // Get all companies (with pagination and filters)
  async getAllCompanies(filters) {
    const { page = 1, limit = 10, ...otherFilters } = filters;

    const skip = (page - 1) * limit;
    const take = parseInt(limit);

    const companies = await companyRepository.findAll({
      ...otherFilters,
      skip,
      take,
    });

    const total = await companyRepository.count(otherFilters);

    return {
      companies,
      pagination: {
        total,
        page: parseInt(page),
        limit: take,
        totalPages: Math.ceil(total / take),
      },
    };
  }

  // Update company
  async updateCompany(id, ownerId, updateData) {
    // Check if company exists and belongs to owner
    const existingCompany = await companyRepository.findById(id);

    if (!existingCompany) {
      throw { statusCode: 404, message: 'Company not found' };
    }

    if (existingCompany.ownerId !== ownerId) {
      throw { 
        statusCode: 403, 
        message: 'You can only update your own company' 
      };
    }

    // Check email uniqueness if being updated
    if (updateData.email && updateData.email !== existingCompany.email) {
      const emailExists = await companyRepository.findByEmail(updateData.email);
      if (emailExists) {
        throw { 
          statusCode: 400, 
          message: 'Company email already registered' 
        };
      }
    }

    // Check GST uniqueness if being updated
    if (updateData.gst && updateData.gst !== existingCompany.gst) {
      const gstExists = await companyRepository.findByGst(updateData.gst);
      if (gstExists) {
        throw { 
          statusCode: 400, 
          message: 'GST number already registered' 
        };
      }
    }

    const updatedCompany = await companyRepository.update(id, ownerId, updateData);

    return updatedCompany;
  }

  // Delete company
  async deleteCompany(id, ownerId) {
    // Check if company exists and belongs to owner
    const existingCompany = await companyRepository.findById(id);

    if (!existingCompany) {
      throw { statusCode: 404, message: 'Company not found' };
    }

    if (existingCompany.ownerId !== ownerId) {
      throw { 
        statusCode: 403, 
        message: 'You can only delete your own company' 
      };
    }

    await companyRepository.delete(id, ownerId);

    return { message: 'Company deleted successfully' };
  }

  // Toggle company active status
  async toggleCompanyStatus(id, ownerId) {
    const company = await companyRepository.findById(id);

    if (!company) {
      throw { statusCode: 404, message: 'Company not found' };
    }

    if (company.ownerId !== ownerId) {
      throw { 
        statusCode: 403, 
        message: 'You can only update your own company' 
      };
    }

    const updatedCompany = await companyRepository.update(id, ownerId, {
      isActive: !company.isActive,
    });

    return updatedCompany;
  }
}

module.exports = new CompanyService();