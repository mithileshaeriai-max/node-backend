/**
 * Raw body middleware for webhook signature verification
 * Place this BEFORE express.json() middleware
 */
const rawBodyMiddleware = (req, res, next) => {
  if (req.path === '/api/meetings/calendly/webhook') {
    let data = '';
    
    req.on('data', chunk => {
      data += chunk;
    });
    
    req.on('end', () => {
      req.rawBody = data;
      next();
    });
  } else {
    next();
  }
};

module.exports = rawBodyMiddleware;