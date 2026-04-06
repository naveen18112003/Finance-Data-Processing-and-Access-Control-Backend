const express = require('express');
const auth = require('../../middleware/auth.middleware');
const authorize = require('../../middleware/role.middleware');
const validate = require('../../middleware/validate.middleware');
const userValidation = require('./user.validation');
const userController = require('./user.controller');
const { ROLES } = require('../../constants/roles');

const router = express.Router();

router
  .route('/')
  .post(auth, authorize([ROLES.ADMIN]), validate(userValidation.createUser), userController.createUser)
  .get(auth, authorize([ROLES.ADMIN]), validate(userValidation.getUsers), userController.getUsers);

router
  .route('/:userId')
  .get(auth, authorize([ROLES.ADMIN, ROLES.ANALYST]), validate(userValidation.getUser), userController.getUser)
  .patch(auth, authorize([ROLES.ADMIN]), validate(userValidation.updateUser), userController.updateUser);

module.exports = router;