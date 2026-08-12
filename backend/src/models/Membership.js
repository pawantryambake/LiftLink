/**
 * @file Membership.js
 * @description Mongoose schema for User-Gym membership subscriptions.
 */

const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    planName: { type: String, required: true },
    price: { type: Number, required: true },
    durationDays: { type: Number, required: true },
    startDate: { type: Date, required: true, default: Date.now },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ['active', 'expired', 'cancelled', 'pending'], default: 'active' },
    paymentMethod: { type: String, default: 'cash' },
    autoRenew: { type: Boolean, default: false },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

membershipSchema.index({ user: 1 });
membershipSchema.index({ gym: 1 });
membershipSchema.index({ status: 1 });

module.exports = mongoose.models.Membership || mongoose.model('Membership', membershipSchema);
