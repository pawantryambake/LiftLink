/**
 * @file PartnerMatch.js
 * @description Shared Partner Match Mongoose Schema.
 */

const mongoose = require('mongoose');

const partnerMatchSchema = new mongoose.Schema(
  {
    requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.models.PartnerMatch || mongoose.model('PartnerMatch', partnerMatchSchema);
