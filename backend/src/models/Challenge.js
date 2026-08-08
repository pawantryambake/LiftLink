/**
 * @file Challenge.js
 * @description Shared Challenge Mongoose Schema.
 */

const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    startDate: { type: Date },
    endDate: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Challenge || mongoose.model('Challenge', challengeSchema);
