/**
 * @file WorkoutHistory.js
 * @description Shared Workout History Mongoose Schema.
 */

const mongoose = require('mongoose');

const workoutHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    workout: { type: mongoose.Schema.Types.ObjectId, ref: 'Workout' },
    completedAt: { type: Date, default: Date.now },
    durationMinutes: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.models.WorkoutHistory || mongoose.model('WorkoutHistory', workoutHistorySchema);
