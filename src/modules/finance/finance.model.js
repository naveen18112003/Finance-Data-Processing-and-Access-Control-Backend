const mongoose = require('mongoose');
const { RECORD_TYPES } = require('../../constants/roles');

const financeSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    type: {
      type: String,
      enum: Object.values(RECORD_TYPES),
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    notes: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'User',
      required: true,
    },
    updatedBy: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'User',
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

financeSchema.index({ date: -1 });
financeSchema.index({ type: 1 });
financeSchema.index({ category: 1 });

const FinanceRecord = mongoose.model('FinanceRecord', financeSchema);
module.exports = FinanceRecord;