const ApiError = require('../utils/apiError');
const { sendResponse } = require('../utils/response');
const { INTERNAL_SERVER_ERROR } = require('../constants/messages');

const errorHandler = (err, req, res, next) => {
  let { statusCode, message } = err;
  
  if (!err.isOperational) {
    statusCode = 500;
    message = INTERNAL_SERVER_ERROR;
  }

  res.locals.errorMessage = err.message;
  
  const response = {
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  };

  res.status(statusCode || 500).json(response);
};

module.exports = errorHandler;