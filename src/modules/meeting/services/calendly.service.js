// import axios from "axios";
const crypto = require('crypto');
const axios = require("axios");

class CalendlyService {
  /**
   * Verify Calendly webhook signature
   * @param {String} payload - Raw request body
   * @param {String} signature - Calendly signature from header
   * @returns {Boolean} Is valid signature
   */
  verifyWebhookSignature(payload, signature) {
    const webhookSecret = process.env.CALENDLY_WEBHOOK_SECRET;

    if (!webhookSecret) {
      console.error('CALENDLY_WEBHOOK_SECRET not configured');
      return false;
    }

    try {
      const hash = crypto
        .createHmac('sha256', webhookSecret)
        .update(payload)
        .digest('base64');

      return hash === signature;
    } catch (error) {
      console.error('Webhook signature verification error:', error);
      return false;
    }
  }

  /**
   * Generate Calendly scheduling link
   * @param {String} meetingType - Type of meeting
   * @param {Object} prefillData - Data to prefill
   * @returns {String} Calendly link
   */
  generateSchedulingLink(meetingType, prefillData = {}) {
    const baseUrl = process.env.CALENDLY_BASE_URL;

    // Map meeting types to Calendly event types
    const eventTypeMap = {
      'DEMO': process.env.CALENDLY_DEMO_EVENT_TYPE,
      'INTERVIEW': process.env.CALENDLY_INTERVIEW_EVENT_TYPE,
      'SUPPORT': process.env.CALENDLY_SUPPORT_EVENT_TYPE
    };

    const eventType = eventTypeMap[meetingType];
    if (!eventType) {
      throw new Error('Invalid meeting type');
    }

    let url = `${baseUrl}/${eventType}`;

    // Add prefill parameters
    const params = new URLSearchParams();
    if (prefillData.name) params.append('name', prefillData.name);
    if (prefillData.email) params.append('email', prefillData.email);

    const queryString = params.toString();
    if (queryString) {
      url += `?${queryString}`;
    }

    return url;
  }

  /**
   * Parse Calendly webhook event
   * @param {Object} payload - Webhook payload
   * @returns {Object} Parsed event data
   */
  parseWebhookEvent(payload) {
    const event = payload.event;
    const eventType = payload.event_type;

    return {
      eventType,
      calendlyEventId: event?.uri?.split('/').pop(),
      inviteeEmail: event?.email,
      inviteeName: event?.name,
      startTime: event?.start_time ? new Date(event.start_time) : null,
      endTime: event?.end_time ? new Date(event.end_time) : null,
      eventUri: event?.uri,
      rescheduleUrl: event?.reschedule_url,
      cancelUrl: event?.cancel_url,
      metadata: payload
    };
  }

  /**
   * Determine meeting status from Calendly event type
   * @param {String} eventType - Calendly event type
   * @returns {String} Meeting status
   */
  getMeetingStatus(eventType) {
    const statusMap = {
      'invitee.created': 'SCHEDULED',
      'invitee.canceled': 'CANCELLED'
    };

    return statusMap[eventType] || 'PENDING';
  }

  async createScheduledEvent({ meetingType, startTime, duration, invitee }) {
    const eventTypeMap = {
      DEMO: process.env.CALENDLY_DEMO_EVENT_TYPE,
      INTERVIEW: process.env.CALENDLY_INTERVIEW_EVENT_TYPE,
      SUPPORT: process.env.CALENDLY_SUPPORT_EVENT_TYPE
    };

    const eventTypeUri = eventTypeMap[meetingType];
    if (!eventTypeUri) throw new Error('Invalid meeting type');

    try {
      const response = await axios.post(
        'https://api.calendly.com/scheduled_events',
        {
          event_type: eventTypeUri,
          start_time: startTime,
          invitee: {
            email: invitee.email,
            name: invitee.name
          }
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.CALENDLY_API_TOKEN}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.resource;
    } catch (error) {
      console.error("Calendly Error:",
        error.response?.data || error.message
      );

      throw new Error(
        error.response?.data?.message || 'Failed to schedule meeting'
      );
    }

  }


}

module.exports = new CalendlyService();