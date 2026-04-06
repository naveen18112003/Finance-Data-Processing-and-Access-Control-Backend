const jwt = require('jsonwebtoken');
const ApiError = require('../utils/apiError');
const { UNAUTHORIZED } = require('../constants/messages');
const User = require('../modules/user/user.model');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      throw new ApiError(401, UNAUTHORIZED);
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findOne({ _id: decoded.sub, isActive: true });
    
    if (!user) {
      throw new ApiError(401, UNAUTHORIZED);
    }
    
    req.user = user;
    next();
  } catch (error) {
    next(new ApiError(401, UNAUTHORIZED));
  }
};

module.exports = auth;