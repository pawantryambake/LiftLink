/**
 * @file Workout.js
 * @description Full Mongoose schema for user workout sessions.
 */

const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: 'General' },
  sets: { type: Number, default: 0 },
  reps: { type: Number, default: 0 },
  weight: { type: Number, default: 0 },     // kg
  duration: { type: Number, default: 0 },    // seconds
  restTime: { type: Number, default: 60 },   // seconds
  notes: { type: String, default: '' },
}, { _id: false });

const workoutSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    type: { type: String, enum: ['strength', 'cardio', 'flexibility', 'hiit', 'sport', 'custom'], default: 'custom' },
    exercises: [exerciseSchema],
    totalDuration: { type: Number, default: 0 }, // minutes
    totalCalories: { type: Number, default: 0 },
    difficulty: { type: String, enum: ['easy', 'moderate', 'hard', 'extreme'], default: 'moderate' },
    completedAt: { type: Date, default: Date.now },
    isFavorite: { type: Boolean, default: false },
    isTemplate: { type: Boolean, default: false }, // saved template
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

workoutSchema.index({ user: 1, completedAt: -1 });

module.exports = mongoose.models.Workout || mongoose.model('Workout', workoutSchema);
