const userRepository = require('./user.repository');
const ApiError = require('../../utils/apiError');
const { USER_NOT_FOUND } = require('../../constants/messages');

class UserService {
  async createUser(userBody) {
    if (await userRepository.findByEmail(userBody.email)) {
      throw new ApiError(400, 'Email already taken');
    }
    return userRepository.create(userBody);
  }

  async getUsers() {
    return userRepository.findAll();
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new ApiError(404, USER_NOT_FOUND);
    }
    return user;
  }

  async updateUserById(id, updateBody) {
    const user = await this.getUserById(id);
    if (updateBody.email && await userRepository.findByEmail(updateBody.email)) {
      throw new ApiError(400, 'Email already taken');
    }
    Object.assign(user, updateBody);
    await user.save();
    return user;
  }
}

module.exports = new UserService();