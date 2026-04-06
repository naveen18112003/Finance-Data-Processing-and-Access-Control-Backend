const User = require('./user.model');

class UserRepository {
  async create(userData) {
    return User.create(userData);
  }

  async findByEmail(email) {
    return User.findOne({ email });
  }

  async findById(id) {
    return User.findById(id);
  }

  async findAll(filter = {}, options = {}) {
    return User.find(filter).select('-password');
  }

  async updateById(id, updateBody) {
    return User.findByIdAndUpdate(id, updateBody, { new: true, runValidators: true });
  }

  async deleteById(id) {
    return User.findByIdAndDelete(id);
  }
}

module.exports = new UserRepository();