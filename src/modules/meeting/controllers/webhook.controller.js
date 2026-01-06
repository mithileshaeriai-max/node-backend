const meetingService = require('../services/meeting.service');
const calendlyService = require('../services/calendly.service');

class WebhookController {
  /**
   * POST /api/meetings/calendly/webhook - Handle Calendly webhook
   */
  async handleCalendlyWebhook(req, res) {
    try {
      // Get raw body for signature verification
      const signature = req.headers['calendly-webhook-signature'];
      const rawBody = req.rawBody; // Requires raw body middleware

      // Verify webhook signature
      const isValid = calendlyService.verifyWebhookSignature(rawBody, signature);

      if (!isValid) {
        console.error('Invalid Calendly webhook signature');
        return res.status(401).json({
          success: false,
          message: 'Invalid signature'
        });
      }

      // Parse webhook event
      const webhookData = calendlyService.parseWebhookEvent(req.body);

      console.log('Calendly webhook received:', webhookData.eventType);

      // Handle webhook event
      const meeting = await meetingService.handleCalendlyWebhook(webhookData);

      return res.status(200).json({
        success: true,
        message: 'Webhook processed',
        data: meeting
      });
    } catch (error) {
      console.error('Webhook processing error:', error);

      // Return 200 to prevent Calendly retries
      return res.status(200).json({
        success: false,
        message: 'Webhook received but processing failed',
        error: error.message
      });
    }
  }
}

module.exports = new WebhookController();