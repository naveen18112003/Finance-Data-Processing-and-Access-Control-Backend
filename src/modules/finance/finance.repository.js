const FinanceRecord = require('./finance.model');

class FinanceRepository {
  async create(recordData) {
    return FinanceRecord.create(recordData);
  }

  async findById(id) {
    return FinanceRecord.findOne({ _id: id, isDeleted: false }).populate('createdBy', 'name email').populate('updatedBy', 'name email');
  }

  async findAll(filter = {}, options = {}) {
    const { page = 1, limit = 10, sortBy = 'date', sortType = 'desc' } = options;
    const skip = (page - 1) * limit;
    
    // Default ensure we don't fetch soft deleted records
    filter.isDeleted = false;

    const sortObject = {};
    sortObject[sortBy] = sortType === 'desc' ? -1 : 1;

    const data = await FinanceRecord.find(filter)
      .populate('createdBy', 'name email')
      .populate('updatedBy', 'name email')
      .sort(sortObject)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await FinanceRecord.countDocuments(filter);

    return {
      data,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit),
      totalResults: total
    };
  }

  async updateById(id, updateBody) {
    return FinanceRecord.findOneAndUpdate({ _id: id, isDeleted: false }, updateBody, { new: true, runValidators: true });
  }

  async softDeleteById(id, userId) {
    return FinanceRecord.findOneAndUpdate({ _id: id, isDeleted: false }, { isDeleted: true, updatedBy: userId }, { new: true });
  }
}

module.exports = new FinanceRepository();