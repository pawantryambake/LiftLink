/**
 * @file Trainer.js
 * @description Full Mongoose schema for Trainer profiles.
 */

const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', default: null },
    name: { type: String, required: true },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    bio: { type: String, default: '' },
    avatar: { type: String, default: '' },
    specializations: [{ type: String }],
    certifications: [{ type: String }],
    experience: { type: Number, default: 0 },
    hourlyRate: { type: Number, default: 0 },
    rating: { type: Number, default: 5.0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    totalClients: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'pending', 'suspended'], default: 'pending' },
    isVerified: { type: Boolean, default: false },
    availability: [{ type: String }],
    adminNote: { type: String, default: '' },
  },
  { timestamps: true }
);

trainerSchema.index({ gym: 1 });
trainerSchema.index({ status: 1 });

module.exports = mongoose.models.Trainer || mongoose.model('Trainer', trainerSchema);
