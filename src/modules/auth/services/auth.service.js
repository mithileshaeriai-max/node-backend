const authRepository = require('../repositories/auth.repository');
const PasswordUtil = require('../../../shared/utils/password.util');
const JwtUtil = require('../../../shared/utils/jwt.util');

class AuthService {
  async register(userData) {
    const { email, password, firstName, lastName, phone } = userData;

    const existingUser = await authRepository.findUserByEmail(email);
    if (existingUser) {
      throw { statusCode: 400, message: 'Email already registered' };
    }

    const hashedPassword = await PasswordUtil.hash(password);

    const user = await authRepository.createUser({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      phone,
    });

    const token = JwtUtil.generate({
      userId: user.id,
      role: user.role,
    });

    return { user, token };
  }

  async login(credentials) {
    const { email, password } = credentials;

    const user = await authRepository.findUserByEmail(email);
    if (!user) {
      throw { statusCode: 401, message: 'Invalid credentials' };
    }

    const isPasswordValid = await PasswordUtil.compare(password, user.password);
    if (!isPasswordValid) {
      throw { statusCode: 401, message: 'Invalid credentials' };
    }

    if (!user.isActive) {
      throw { statusCode: 403, message: 'Account is inactive' };
    }

    const token = JwtUtil.generate({
      userId: user.id,
      role: user.role,
    });

    const { password: _, ...userWithoutPassword } = user;

    return { user: userWithoutPassword, token };
  }

  async validateToken(userId) {
    const user = await authRepository.findUserById(userId);
    if (!user || !user.isActive) {
      throw { statusCode: 401, message: 'Invalid token or user inactive' };
    }
    return user;
  }
}

module.exports = new AuthService();