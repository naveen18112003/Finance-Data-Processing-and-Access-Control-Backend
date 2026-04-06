const catchAsync = require('../../utils/catchAsync');
const { sendResponse } = require('../../utils/response');
const analyticsService = require('./analytics.service');

const getSummary = catchAsync(async (req, res) => {
  const summary = await analyticsService.getSummary();
  sendResponse(res, 200, 'Summary retrieved successfully', summary);
});

const getTrends = catchAsync(async (req, res) => {
  const trends = await analyticsService.getMonthlyTrends();
  sendResponse(res, 200, 'Trends retrieved successfully', trends);
});

const getCategoryTotals = catchAsync(async (req, res) => {
  const categoryTotals = await analyticsService.getCategoryTotals();
  sendResponse(res, 200, 'Category totals retrieved successfully', categoryTotals);
});

const getRecentActivity = catchAsync(async (req, res) => {
  const recent = await analyticsService.getRecentActivity();
  sendResponse(res, 200, 'Recent activity retrieved successfully', recent);
});

module.exports = {
  getSummary,
  getTrends,
  getCategoryTotals,
  getRecentActivity,
};