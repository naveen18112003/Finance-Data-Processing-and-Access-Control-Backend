const express = require('express');
const auth = require('../../middleware/auth.middleware');
const authorize = require('../../middleware/role.middleware');
const analyticsController = require('./analytics.controller');
const { ROLES } = require('../../constants/roles');

const router = express.Router();

router.use(auth);
// Analytics are viewable by ANALYST and ADMIN only
router.use(authorize([ROLES.ADMIN, ROLES.ANALYST]));

router.get('/summary', analyticsController.getSummary);
router.get('/trends', analyticsController.getTrends);
router.get('/category', analyticsController.getCategoryTotals);
router.get('/recent', analyticsController.getRecentActivity);

module.exports = router;