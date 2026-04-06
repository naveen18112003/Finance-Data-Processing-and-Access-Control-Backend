const financeRepository = require('./finance.repository');
const ApiError = require('../../utils/apiError');
const { RECORD_NOT_FOUND } = require('../../constants/messages');

class FinanceService {
  async createRecord(recordData, user) {
    recordData.createdBy = user._id;
    return financeRepository.create(recordData);
  }

  async getRecords(filter, options) {
    return financeRepository.findAll(filter, options);
  }

  async getRecordById(id) {
    const record = await financeRepository.findById(id);
    if (!record) {
      throw new ApiError(404, RECORD_NOT_FOUND);
    }
    return record;
  }

  async updateRecordById(id, updateBody, user) {
    const record = await this.getRecordById(id);
    updateBody.updatedBy = user._id;
    
    Object.assign(record, updateBody);
    await record.save();
    return record;
  }

  async deleteRecordById(id, user) {
    const record = await this.getRecordById(id);
    await financeRepository.softDeleteById(id, user._id);
    return record;
  }
}

module.exports = new FinanceService();