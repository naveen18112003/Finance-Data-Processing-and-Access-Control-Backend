const express = require('express');
const auth = require('../../middleware/auth.middleware');
const authorize = require('../../middleware/role.middleware');
const validate = require('../../middleware/validate.middleware');
const financeValidation = require('./finance.validation');
const financeController = require('./finance.controller');
const { ROLES } = require('../../constants/roles');

const router = express.Router();

router
  .route('/')
  .post(auth, authorize([ROLES.ADMIN, ROLES.ANALYST]), validate(financeValidation.createRecord), financeController.createRecord)
  .get(auth, authorize([ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER]), validate(financeValidation.getRecords), financeController.getRecords);

router
  .route('/:recordId')
  .get(auth, authorize([ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER]), validate(financeValidation.getRecord), financeController.getRecord)
  .patch(auth, authorize([ROLES.ADMIN]), validate(financeValidation.updateRecord), financeController.updateRecord)
  .delete(auth, authorize([ROLES.ADMIN]), validate(financeValidation.deleteRecord), financeController.deleteRecord);

module.exports = router;