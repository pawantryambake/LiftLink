/**
 * @file Workout.js
 * @description Shared Workout Mongoose Schema.
 */

const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    exercises: [
      {
        name: { type: String },
        sets: { type: Number },
        reps: { type: Number },
        weight: { type: Number },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.models.Workout || mongoose.model('Workout', workoutSchema);
