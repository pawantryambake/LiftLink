/**
 * @file Membership.js
 * @description Shared Membership Mongoose Schema.
 */

const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema(
  {
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    durationDays: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Membership || mongoose.model('Membership', membershipSchema);
