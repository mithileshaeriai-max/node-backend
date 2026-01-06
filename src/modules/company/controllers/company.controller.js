const companyService = require('../services/company.service');
const ResponseUtil = require('../../../shared/utils/response.util');
const { HTTP_STATUS } = require('../../../shared/constants/http.constants');

class CompanyController {
  // Create company
  async createCompany(req, res, next) {
    try {
      const company = await companyService.createCompany(req.user.id, req.body);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.CREATED,
        'Company registered successfully',
        company
      );
    } catch (error) {
      next(error);
    }
  }

  // Get single company (public)
  async getCompany(req, res, next) {
    try {
      const company = await companyService.getCompanyById(req.params.id);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Company retrieved successfully',
        company
      );
    } catch (error) {
      next(error);
    }
  }

  // Get company with stats
  async getCompanyStats(req, res, next) {
    try {
      const stats = await companyService.getCompanyStats(req.params.id);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Company stats retrieved successfully',
        stats
      );
    } catch (error) {
      next(error);
    }
  }

  // Get my company
  async getMyCompany(req, res, next) {
    try {
      const company = await companyService.getMyCompany(req.user.id);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Your company retrieved successfully',
        company
      );
    } catch (error) {
      next(error);
    }
  }

  // Get all companies
  async getAllCompanies(req, res, next) {
    try {
      const filters = {
        page: req.query.page,
        limit: req.query.limit,
        industry: req.query.industry,
        city: req.query.city,
        search: req.query.search,
        isVerified: req.query.isVerified === 'true' ? true : req.query.isVerified === 'false' ? false : undefined,
        isActive: req.query.isActive === 'true' ? true : req.query.isActive === 'false' ? false : undefined,
      };

      const result = await companyService.getAllCompanies(filters);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Companies retrieved successfully',
        result
      );
    } catch (error) {
      next(error);
    }
  }

  // Update company
  async updateCompany(req, res, next) {
    try {
      const company = await companyService.updateCompany(
        req.params.id,
        req.user.id,
        req.body
      );
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Company updated successfully',
        company
      );
    } catch (error) {
      next(error);
    }
  }

  // Delete company
  async deleteCompany(req, res, next) {
    try {
      const result = await companyService.deleteCompany(req.params.id, req.user.id);
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        result.message
      );
    } catch (error) {
      next(error);
    }
  }

  // Toggle company status
  async toggleStatus(req, res, next) {
    try {
      const company = await companyService.toggleCompanyStatus(
        req.params.id,
        req.user.id
      );
      return ResponseUtil.success(
        res,
        HTTP_STATUS.OK,
        'Company status updated successfully',
        company
      );
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CompanyController();