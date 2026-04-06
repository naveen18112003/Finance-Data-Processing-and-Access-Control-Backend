const FinanceRecord = require('../finance/finance.model');

class AnalyticsService {
  async getSummary() {
    const result = await FinanceRecord.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ]);

    let income = 0;
    let expense = 0;

    result.forEach(item => {
      if (item._id === 'income') income = item.total;
      if (item._id === 'expense') expense = item.total;
    });

    return {
      totalIncome: income,
      totalExpense: expense,
      netBalance: income - expense
    };
  }

  async getMonthlyTrends() {
    return FinanceRecord.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);
  }

  async getCategoryTotals() {
    return FinanceRecord.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: {
            category: '$category',
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { total: -1 } }
    ]);
  }

  async getRecentActivity() {
    return FinanceRecord.find({ isDeleted: false })
      .sort({ date: -1, createdAt: -1 })
      .limit(5)
      .populate('createdBy', 'name email');
  }
}

module.exports = new AnalyticsService();