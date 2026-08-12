/**
 * @file PartnerMatch.js
 * @description Partner Match Mongoose Schema.
 */

const mongoose = require('mongoose');

const partnerMatchSchema = new mongoose.Schema(
  {
    requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
    note: { type: String, default: '' },
    matchScore: { type: Number, default: 85 },
  },
  { timestamps: true }
);

partnerMatchSchema.index({ requester: 1, recipient: 1 }, { unique: true });

module.exports = mongoose.models.PartnerMatch || mongoose.model('PartnerMatch', partnerMatchSchema);
