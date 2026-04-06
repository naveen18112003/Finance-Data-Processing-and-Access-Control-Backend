const jwt = require('jsonwebtoken');
const userService = require('../user/user.service');
const userRepository = require('../user/user.repository');
const ApiError = require('../../utils/apiError');
const { INVALID_CREDENTIALS } = require('../../constants/messages');

class AuthService {
  async loginUserWithEmailAndPassword(email, password) {
    const user = await userRepository.findByEmail(email);
    if (!user || !(await user.isPasswordMatch(password))) {
      throw new ApiError(401, INVALID_CREDENTIALS);
    }
    if (!user.isActive) {
      throw new ApiError(401, 'Account is inactive. Please contact admin.');
    }
    return user;
  }

  generateAuthToken(user) {
    return jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
  }
}

module.exports = new AuthService();