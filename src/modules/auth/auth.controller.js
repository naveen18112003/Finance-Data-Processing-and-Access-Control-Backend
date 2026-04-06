const catchAsync = require('../../utils/catchAsync');
const { sendResponse } = require('../../utils/response');
const authService = require('./auth.service');
const { LOGIN_SUCCESS } = require('../../constants/messages');

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.loginUserWithEmailAndPassword(email, password);
  const token = authService.generateAuthToken(user);
  sendResponse(res, 200, LOGIN_SUCCESS, { user, token });
});

module.exports = {
  login,
};