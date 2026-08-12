/**
 * @file UserChallengeProgress.js
 * @description Mongoose schema tracking a user's enrollment and progress in a challenge.
 */

const mongoose = require('mongoose');

const userChallengeProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    challenge: { type: mongoose.Schema.Types.ObjectId, ref: 'Challenge', required: true },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    status: { type: String, enum: ['active', 'completed'], default: 'active' },
    joinedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

userChallengeProgressSchema.index({ user: 1, challenge: 1 }, { unique: true });

module.exports = mongoose.models.UserChallengeProgress || mongoose.model('UserChallengeProgress', userChallengeProgressSchema);
