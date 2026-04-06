const catchAsync = require('../../utils/catchAsync');
const { sendResponse } = require('../../utils/response');
const financeService = require('./finance.service');
const { RECORD_CREATED, RECORD_UPDATED, RECORD_DELETED } = require('../../constants/messages');

const createRecord = catchAsync(async (req, res) => {
  const record = await financeService.createRecord(req.body, req.user);
  sendResponse(res, 201, RECORD_CREATED, record);
});

const getRecords = catchAsync(async (req, res) => {
  const filter = {};
  if (req.query.type) filter.type = req.query.type;
  if (req.query.category) filter.category = req.query.category;
  
  // Date range filter
  if (req.query.startDate && req.query.endDate) {
    filter.date = { $gte: new Date(req.query.startDate), $lte: new Date(req.query.endDate) };
  } else if (req.query.startDate) {
    filter.date = { $gte: new Date(req.query.startDate) };
  } else if (req.query.endDate) {
    filter.date = { $lte: new Date(req.query.endDate) };
  }

  const options = {
    page: req.query.page,
    limit: req.query.limit,
    sortBy: req.query.sortBy,
    sortType: req.query.sortType
  };

  const result = await financeService.getRecords(filter, options);
  sendResponse(res, 200, 'Records retrieved successfully', result);
});

const getRecord = catchAsync(async (req, res) => {
  const record = await financeService.getRecordById(req.params.recordId);
  sendResponse(res, 200, 'Record retrieved successfully', record);
});

const updateRecord = catchAsync(async (req, res) => {
  const record = await financeService.updateRecordById(req.params.recordId, req.body, req.user);
  sendResponse(res, 200, RECORD_UPDATED, record);
});

const deleteRecord = catchAsync(async (req, res) => {
  await financeService.deleteRecordById(req.params.recordId, req.user);
  sendResponse(res, 200, RECORD_DELETED);
});

module.exports = {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord,
};