module.exports = {
  meetingRoutes: require('./routes/meeting.routes'),
  meetingService: require('./services/meeting.service'),
  meetingRepository: require('./repositories/meeting.repository'),
  calendlyService: require('./services/calendly.service').default
};