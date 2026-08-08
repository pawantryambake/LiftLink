/**
 * @file User.js
 * @description Shared User Mongoose Schema.
 */

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ['user', 'gym-owner', 'admin', 'trainer'],
      default: 'user',
    },
    bio: { type: String },
    fitnessGoals: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
