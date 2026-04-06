const catchAsync = require('../../utils/catchAsync');
const { sendResponse } = require('../../utils/response');
const userService = require('./user.service');
const { USER_CREATED } = require('../../constants/messages');

const createUser = catchAsync(async (req, res) => {
  const user = await userService.createUser(req.body);
  sendResponse(res, 201, USER_CREATED, user);
});

const getUsers = catchAsync(async (req, res) => {
  const users = await userService.getUsers();
  sendResponse(res, 200, 'Users retrieved successfully', users);
});

const getUser = catchAsync(async (req, res) => {
  const user = await userService.getUserById(req.params.userId);
  sendResponse(res, 200, 'User retrieved successfully', user);
});

const updateUser = catchAsync(async (req, res) => {
  const user = await userService.updateUserById(req.params.userId, req.body);
  sendResponse(res, 200, 'User updated successfully', user);
});

module.exports = {
  createUser,
  getUsers,
  getUser,
  updateUser,
};