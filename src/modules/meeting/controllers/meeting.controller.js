const meetingService = require('../services/meeting.service');

class MeetingController {
  /**
   * POST /api/meetings - Create meeting request
   */
  async createMeeting(req, res) {
    try {
      const meeting = await meetingService.createMeeting(req.body);

      return res.status(201).json({
        success: true,
        message: 'Meeting created successfully',
        data: meeting
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * GET /api/meetings - Get all meetings (Admin)
   */
  async getMeetings(req, res) {
    try {
      const { status, meetingType, contactId, page = 1, limit = 10 } = req.query;

      const filters = {};
      if (status) filters.status = status;
      if (meetingType) filters.meetingType = meetingType;
      if (contactId) filters.contactId = contactId;

      const result = await meetingService.getMeetings(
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
   * GET /api/meetings/:id - Get single meeting
   */
  async getMeetingById(req, res) {
    try {
      const meeting = await meetingService.getMeetingById(req.params.id);

      return res.status(200).json({
        success: true,
        data: meeting
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * PATCH /api/meetings/:id/status - Update meeting status
   */
  async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const meeting = await meetingService.updateMeetingStatus(
        req.params.id,
        status
      );

      return res.status(200).json({
        success: true,
        message: 'Meeting status updated',
        data: meeting
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * POST /api/meetings/:id/cancel - Cancel meeting
   */
  async cancelMeeting(req, res) {
    try {
      const meeting = await meetingService.cancelMeeting(req.params.id);

      return res.status(200).json({
        success: true,
        message: 'Meeting cancelled',
        data: meeting
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * DELETE /api/meetings/:id - Delete meeting
   */
  async deleteMeeting(req, res) {
    try {
      await meetingService.deleteMeeting(req.params.id);

      return res.status(200).json({
        success: true,
        message: 'Meeting deleted successfully'
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message
      });
    }
  }
  async scheduleMeeting(req, res) {
    try {
      const { startTime, duration } = req.body;
      const meeting = await meetingService.scheduleMeeting(
        req.params.id,
        startTime,
        duration
      );

      return res.status(200).json({
        success: true,
        message: 'Meeting scheduled successfully',
        data: meeting
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new MeetingController();