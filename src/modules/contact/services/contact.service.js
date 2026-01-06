const contactRepository = require('../repositories/contact.repository');

class ContactService {
  /**
   * Create new contact with validation
   * @param {Object} contactData - Contact information
   * @returns {Promise<Object>} Created contact
   */
  async createContact(contactData) {
    const { name, email, phone, message, company, source } = contactData;

    // Business logic: Normalize phone number
    const normalizedPhone = phone.replace(/\D/g, '');
    if((/^[6-9]\d{9}$/.test(normalizedPhone))===false){
      return res.status(400).json({ message: "Invalid Phone Number" });
    }
    const contact = await contactRepository.create({
      name: name.trim(),
      email: email ? email.toLowerCase().trim() : null,
      phone: normalizedPhone,
      message: message?.trim(),
      company: company?.trim(),
      source: source || 'website',
      status: 'NEW'
    });

    return contact;
  }

  /**
   * Get all contacts with filters
   * @param {Object} filters - Filter options
   * @param {Number} page - Page number
   * @param {Number} limit - Items per page
   * @returns {Promise<Object>} Contacts list
   */
  async getContacts(filters, page, limit) {
    return await contactRepository.findAll(filters, page, limit);
  }

  /**
   * Get single contact by ID
   * @param {String} id - Contact ID
   * @returns {Promise<Object>} Contact details
   */
  async getContactById(id) {
    const contact = await contactRepository.findById(id);

    if (!contact) {
      throw new Error('Contact not found');
    }

    return contact;
  }

  /**
  * Update contact details (email NOT allowed)
  * @param {String} id - Contact ID
  * @param {Object} data - Fields to update
  * @returns {Promise<Object>} Updated contact
  */
  async updateContact(id, data) {
    // Double safety: email update not allowed
    if (data.email) {
      throw new Error('Email cannot be updated');
    }

    const contact = await contactRepository.findById(id);
    if (!contact) {
      throw new Error('Contact not found');
    }

    // Remove undefined fields
    Object.keys(data).forEach(
      (key) => data[key] === undefined && delete data[key]
    );

    return await contactRepository.update(id, data);
  }

  /**
   * Delete contact
   * @param {String} id - Contact ID
   * @returns {Promise<Object>} Deleted contact
   */
  async deleteContact(id) {
    const contact = await contactRepository.findById(id);
    if (!contact) {
      throw new Error('Contact not found');
    }

    return await contactRepository.delete(id);
  }
}

module.exports = new ContactService();