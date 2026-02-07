const mongoose = require('mongoose');

const GarbageReportSchema = new mongoose.Schema({
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  cleanedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true
    },
    address: String
  },
  description: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'cleaned'],
    default: 'pending'
  },
  cleanedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

GarbageReportSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('GarbageReport', GarbageReportSchema);
