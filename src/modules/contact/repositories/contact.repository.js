const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class ContactRepository {
  /**
   * Create a new contact
   * @param {Object} data - Contact data
   * @returns {Promise<Object>} Created contact
   */
  async create(data) {
    return await prisma.contact.create({
      data
    });
  }

  /**
   * Find all contacts with pagination and filters
   * @param {Object} filters - Filter criteria
   * @param {Number} page - Page number
   * @param {Number} limit - Items per page
   * @returns {Promise<Object>} Contacts list with pagination
   */
  async findAll(filters = {}, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const where = {};
    if (filters.status) where.status = filters.status;
    if (filters.source) where.source = filters.source;
    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
        { phone: { contains: filters.search } }
      ];
    }

    const [contacts, total] = await Promise.all([
      prisma.contact.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.contact.count({ where })
    ]);

    return {
      data: contacts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Find contact by ID
   * @param {String} id - Contact ID
   * @returns {Promise<Object|null>} Contact or null
   */
  async findById(id) {
    return await prisma.contact.findUnique({
      where: { id },
      include: {
        meetings: {
          orderBy: { createdAt: 'desc' }
        }
      }
    });
  }


  /**
   * Delete contact
   * @param {String} id - Contact ID
   * @returns {Promise<Object>} Deleted contact
   */
  async delete(id) {
    return await prisma.contact.delete({
      where: { id }
    });
  }
  /**
 * Update contact details (email not allowed)
 * @param {String} id - Contact ID
 * @param {Object} data - Fields to update
 * @returns {Promise<Object>} Updated contact
 */
  async update(id, data) {
    return await prisma.contact.update({
      where: { id },
      data
    });
  }

}


module.exports = new ContactRepository();