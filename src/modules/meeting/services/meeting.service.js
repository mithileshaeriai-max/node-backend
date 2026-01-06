const meetingRepository = require('../repositories/meeting.repository');
const calendlyService = require('./calendly.service');

function getCalendlySlug(meetingType) {
  switch (meetingType) {
    case 'DEMO':
      return process.env.CALENDLY_DEMO_EVENT_TYPE; // "30min"
    case 'INTERVIEW':
      return process.env.CALENDLY_INTERVIEW_EVENT_TYPE;
    case 'SUPPORT':
      return process.env.CALENDLY_SUPPORT_EVENT_TYPE;
    default:
      throw new Error('Invalid meeting type');
  }
}


class MeetingService {
  /**
   * Create new meeting request
   * @param {Object} meetingData - Meeting information
   * @returns {Promise<Object>} Created meeting with Calendly link
   */
  async createMeeting(meetingData) {
    const { contactId, meetingType, prefillData } = meetingData;

    // Generate Calendly scheduling link
    const slug = getCalendlySlug(meetingType);

    const calendlyLink = `${process.env.CALENDLY_BASE_URL}/${slug}`;


    const meeting = await meetingRepository.create({
      contactId: contactId || null,
      meetingType,
      calendlyLink,
      status: 'PENDING'
    });

    return {
      ...meeting,
      message: 'Please complete scheduling via the Calendly link'
    };
  }

  /**
   * Get all meetings with filters
   * @param {Object} filters - Filter options
   * @param {Number} page - Page number
   * @param {Number} limit - Items per page
   * @returns {Promise<Object>} Meetings list
   */
  async getMeetings(filters, page, limit) {
    return await meetingRepository.findAll(filters, page, limit);
  }

  /**
   * Get single meeting by ID
   * @param {String} id - Meeting ID
   * @returns {Promise<Object>} Meeting details
   */
  async getMeetingById(id) {
    const meeting = await meetingRepository.findById(id);

    if (!meeting) {
      throw new Error('Meeting not found');
    }

    return meeting;
  }

  /**
   * Update meeting status
   * @param {String} id - Meeting ID
   * @param {String} status - New status
   * @returns {Promise<Object>} Updated meeting
   */
  async updateMeetingStatus(id, status) {
    const validStatuses = ['PENDING', 'SCHEDULED', 'CANCELLED', 'COMPLETED'];

    if (!validStatuses.includes(status)) {
      throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
    }

    const meeting = await meetingRepository.findById(id);
    if (!meeting) {
      throw new Error('Meeting not found');
    }

    return await meetingRepository.update(id, { status });
  }

  /**
   * Handle Calendly webhook event
   * @param {Object} webhookData - Parsed webhook data
   * @returns {Promise<Object>} Updated meeting
   */
  async handleCalendlyWebhook(webhookData) {
    const {
      eventType,
      calendlyEventId,
      inviteeEmail,
      inviteeName,
      startTime,
      endTime,
      metadata
    } = webhookData;

    const status = calendlyService.getMeetingStatus(eventType);

    // Find meeting by Calendly event ID
    let meeting = await meetingRepository.findByCalendlyEventId(calendlyEventId);

    if (meeting) {
      // Update existing meeting
      meeting = await meetingRepository.updateByCalendlyEventId(
        calendlyEventId,
        {
          status,
          startTime,
          endTime,
          metadata
        }
      );
    } else {
      // Create new meeting record from webhook
      meeting = await meetingRepository.create({
        calendlyEventId,
        status,
        startTime,
        endTime,
        meetingType: 'DEMO', // Default, can be customized
        metadata
      });
    }

    return meeting;
  }

  /**
   * Cancel meeting
   * @param {String} id - Meeting ID
   * @returns {Promise<Object>} Cancelled meeting
   */
  async cancelMeeting(id) {
    const meeting = await meetingRepository.findById(id);

    if (!meeting) {
      throw new Error('Meeting not found');
    }

    if (meeting.status === 'COMPLETED') {
      throw new Error('Cannot cancel completed meeting');
    }

    return await meetingRepository.update(id, {
      status: 'CANCELLED'
    });
  }

  /**
   * Delete meeting
   * @param {String} id - Meeting ID
   * @returns {Promise<Object>} Deleted meeting
   */
  async deleteMeeting(id) {
    const meeting = await meetingRepository.findById(id);
    if (!meeting) {
      throw new Error('Meeting not found');
    }

    return await meetingRepository.delete(id);
  }

  async scheduleMeeting(meetingId, startTime, duration) {
    const meeting = await meetingRepository.findById(meetingId);

    if (!meeting) throw new Error('Meeting not found');
    if (meeting.status !== 'PENDING') {
      throw new Error('Meeting already scheduled or cancelled');
    }

    const calendlyEvent = await calendlyService.createScheduledEvent({
      meetingType: meeting.meetingType,
      startTime,
      duration,
      invitee: {
        email: meeting.contact?.email,
        name: meeting.contact?.name
      }
    });

    return await meetingRepository.update(meetingId, {
      status: 'SCHEDULED',
      calendlyEventId: calendlyEvent.id,
      startTime: calendlyEvent.start_time,
      endTime: calendlyEvent.end_time,
      metadata: calendlyEvent
    });
  }

}

module.exports = new MeetingService();