const contactService = require('../services/contact.service');

class ContactController {
  /**
   * POST /api/contacts - Create new contact
   */
  async createContact(req, res) {
    try {
      const contact = await contactService.createContact(req.body);

      return res.status(201).json({
        success: true,
        message: 'Contact created successfully',
        data: contact
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/contacts - Get all contacts (Admin)
   */
  async getContacts(req, res) {
    try {
      const { status, source, search, page = 1, limit = 10 } = req.query;

      const filters = {};
      if (status) filters.status = status;
      if (source) filters.source = source;
      if (search) filters.search = search;

      const result = await contactService.getContacts(
        filters,
        parseInt(page),
        parseInt(limit)
      );

      return res.status(200).json({
        success: true,
        data: result.data,
        pagination: result.pagination
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/contacts/:id - Get single contact
   */
  async getContactById(req, res) {
    try {
      const contact = await contactService.getContactById(req.params.id);

      return res.status(200).json({
        success: true,
        data: contact
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
  * PATCH /api/contacts/:id - Update contact details (email NOT allowed)
  */
  async updateContact(req, res) {
    try {
      const { id } = req.params;

      // 🔒 Email update strictly not allowed
      if (req.body.email) {
        return res.status(400).json({
          success: false,
          message: 'Email cannot be updated'
        });
      }

      const updatedContact = await contactService.updateContact(id, req.body);

      return res.status(200).json({
        success: true,
        message: 'Contact updated successfully',
        data: updatedContact
      });

    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }


  /**
   * DELETE /api/contacts/:id - Delete contact
   */
  async deleteContact(req, res) {
    try {
      await contactService.deleteContact(req.params.id);

      return res.status(200).json({
        success: true,
        message: 'Contact deleted successfully'
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new ContactController();