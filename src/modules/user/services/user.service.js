const userRepository = require('../repositories/user.repository');
const PasswordUtil = require('../../../shared/utils/password.util');

class UserService {
  async getProfile(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw { statusCode: 404, message: 'User not found' };
    }
    return user;
  }

  async updateProfile(userId, updateData) {
    const { firstName, lastName, phone, avatar } = updateData;

    const dataToUpdate = {};
    if (firstName) dataToUpdate.firstName = firstName;
    if (lastName) dataToUpdate.lastName = lastName;
    if (phone) dataToUpdate.phone = phone;
    if (avatar) dataToUpdate.avatar = avatar;

    const updatedUser = await userRepository.update(userId, dataToUpdate);
    return updatedUser;
  }

  async changePassword(userId, passwordData) {
    const { currentPassword, newPassword } = passwordData;

    const user = await userRepository.findWithPassword(userId);
    if (!user) {
      throw { statusCode: 404, message: 'User not found' };
    }

    const isPasswordValid = await PasswordUtil.compare(
      currentPassword,
      user.password
    );

    if (!isPasswordValid) {
      throw { statusCode: 400, message: 'Current password is incorrect' };
    }

    const hashedPassword = await PasswordUtil.hash(newPassword);
    await userRepository.update(userId, { password: hashedPassword });

    return { message: 'Password changed successfully' };
  }
}

module.exports = new UserService();