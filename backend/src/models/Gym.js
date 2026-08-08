/**
 * @file Gym.js
 * @description Shared Gym Mongoose Schema.
 */

const mongoose = require('mongoose');

const gymSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    address: { type: String },
    city: { type: String },
    phone: { type: String },
    rating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Gym || mongoose.model('Gym', gymSchema);
