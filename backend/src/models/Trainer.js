/**
 * @file Trainer.js
 * @description Shared Trainer Mongoose Schema.
 */

const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym' },
    specializations: [{ type: String }],
    hourlyRate: { type: Number },
    rating: { type: Number, default: 5.0 },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Trainer || mongoose.model('Trainer', trainerSchema);
