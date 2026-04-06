const ApiError = require('../utils/apiError');
const { FORBIDDEN } = require('../constants/messages');

const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ApiError(403, FORBIDDEN));
    }
    next();
  };
};

module.exports = authorize;