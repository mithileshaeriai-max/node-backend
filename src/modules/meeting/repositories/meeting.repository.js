const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class MeetingRepository {
  /**
   * Create new meeting
   * @param {Object} data - Meeting data
   * @returns {Promise<Object>} Created meeting
   */
  async create(data) {
    return await prisma.meeting.create({
      data,
      include: {
        contact: true
      }
    });
  }

  /**
   * Find all meetings with filters
   * @param {Object} filters - Filter criteria
   * @param {Number} page - Page number
   * @param {Number} limit - Items per page
   * @returns {Promise<Object>} Meetings list
   */
  async findAll(filters = {}, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    
    const where = {};
    if (filters.status) where.status = filters.status;
    if (filters.meetingType) where.meetingType = filters.meetingType;
    if (filters.contactId) where.contactId = filters.contactId;

    const [meetings, total] = await Promise.all([
      prisma.meeting.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          contact: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true
            }
          }
        }
      }),
      prisma.meeting.count({ where })
    ]);

    return {
      data: meetings,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Find meeting by ID
   * @param {String} id - Meeting ID
   * @returns {Promise<Object|null>} Meeting or null
   */
  async findById(id) {
    return await prisma.meeting.findUnique({
      where: { id },
      include: {
        contact: true
      }
    });
  }

  /**
   * Find meeting by Calendly event ID
   * @param {String} calendlyEventId - Calendly event ID
   * @returns {Promise<Object|null>} Meeting or null
   */
  async findByCalendlyEventId(calendlyEventId) {
    return await prisma.meeting.findUnique({
      where: { calendlyEventId },
      include: {
        contact: true
      }
    });
  }

  /**
   * Update meeting
   * @param {String} id - Meeting ID
   * @param {Object} data - Update data
   * @returns {Promise<Object>} Updated meeting
   */
  async update(id, data) {
    return await prisma.meeting.update({
      where: { id },
      data,
      include: {
        contact: true
      }
    });
  }

  /**
   * Update meeting by Calendly event ID
   * @param {String} calendlyEventId - Calendly event ID
   * @param {Object} data - Update data
   * @returns {Promise<Object>} Updated meeting
   */
  async updateByCalendlyEventId(calendlyEventId, data) {
    return await prisma.meeting.update({
      where: { calendlyEventId },
      data,
      include: {
        contact: true
      }
    });
  }

  /**
   * Delete meeting
   * @param {String} id - Meeting ID
   * @returns {Promise<Object>} Deleted meeting
   */
  async delete(id) {
    return await prisma.meeting.delete({
      where: { id }
    });
  }
}

module.exports = new MeetingRepository();