/**
 * @file Report.js
 * @description Mongoose schema for admin abuse reports.
 */

const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reportedUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    reportedGym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', default: null },
    reportedTrainer: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer', default: null },
    category: {
      type: String,
      enum: ['Spam', 'Fraud', 'Harassment', 'Fake Profile', 'Inappropriate Content', 'Safety Concern', 'Other'],
      required: true,
    },
    description: { type: String, required: true },
    evidence: [{ type: String }], // URL links or file paths
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'Resolved', 'Dismissed'],
      default: 'Pending',
    },
    priority: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
    adminNote: { type: String, default: '' },
    resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

reportSchema.index({ status: 1 });
reportSchema.index({ reporter: 1 });

module.exports = mongoose.models.Report || mongoose.model('Report', reportSchema);
