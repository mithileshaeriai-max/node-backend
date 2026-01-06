const jwt = require('jsonwebtoken');
const config = require('../config/app.config');

class JwtUtil {
  static generate(payload) {
    return jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn,
    });
  }

  static verify(token) {
    return jwt.verify(token, config.jwt.secret);
  }
}

module.exports = JwtUtil;