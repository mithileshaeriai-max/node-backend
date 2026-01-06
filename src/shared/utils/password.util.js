const bcrypt = require('bcryptjs');

class PasswordUtil {
  static async hash(password) {
    return await bcrypt.hash(password, 12);
  }

  static async compare(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

module.exports = PasswordUtil;