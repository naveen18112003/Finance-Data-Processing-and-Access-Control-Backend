const Joi = require('joi');
const { objectId } = require('../../validations/custom.validation');
const { RECORD_TYPES } = require('../../constants/roles');

const createRecord = {
  body: Joi.object().keys({
    amount: Joi.number().min(0).required(),
    type: Joi.string().valid(...Object.values(RECORD_TYPES)).required(),
    category: Joi.string().required(),
    date: Joi.date(),
    notes: Joi.string().allow(''),
  }),
};

const getRecords = {
  query: Joi.object().keys({
    type: Joi.string().valid(...Object.values(RECORD_TYPES)),
    category: Joi.string(),
    startDate: Joi.date(),
    endDate: Joi.date(),
    page: Joi.number().integer().min(1),
    limit: Joi.number().integer().min(1),
    sortBy: Joi.string(),
    sortType: Joi.string().valid('asc', 'desc'),
  }),
};

const getRecord = {
  params: Joi.object().keys({
    recordId: Joi.string().custom(objectId),
  }),
};

const updateRecord = {
  params: Joi.object().keys({
    recordId: Joi.required().custom(objectId),
  }),
  body: Joi.object()
    .keys({
      amount: Joi.number().min(0),
      type: Joi.string().valid(...Object.values(RECORD_TYPES)),
      category: Joi.string(),
      date: Joi.date(),
      notes: Joi.string().allow(''),
    })
    .min(1),
};

const deleteRecord = {
  params: Joi.object().keys({
    recordId: Joi.string().custom(objectId),
  }),
};

module.exports = {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord,
};