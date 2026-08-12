/**
 * @file Challenge.js
 * @description Challenge Mongoose Schema.
 */

const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    category: { type: String, enum: ['strength', 'cardio', 'yoga', 'transformation', 'community'], default: 'strength' },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
    durationDays: { type: Number, default: 30 },
    duration: { type: String, default: '30 Days' },
    target: { type: String, default: 'Complete all daily targets' },
    reward: { type: String, default: '🥇 Gold Champion Badge' },
    participantsCount: { type: Number, default: 0 },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date },
    status: { type: String, enum: ['active', 'upcoming', 'completed'], default: 'active' },
    tag: { type: String, enum: ['featured', 'active', 'upcoming'], default: 'active' },
    img: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Challenge || mongoose.model('Challenge', challengeSchema);
