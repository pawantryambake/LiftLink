/**
 * @file Gym.js
 * @description Full Mongoose schema for Gym entities.
 */

const mongoose = require('mongoose');

const membershipPlanSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  durationDays: { type: Number, required: true },
  features: [{ type: String }],
  isActive: { type: Boolean, default: true },
});

const operatingHoursSchema = new mongoose.Schema({
  day: { type: String },
  open: { type: String },
  close: { type: String },
  isClosed: { type: Boolean, default: false },
});

const gymSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    address: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    pincode: { type: String, default: '' },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    website: { type: String, default: '' },
    images: [{ type: String }],
    amenities: [{ type: String }],
    membershipPlans: [membershipPlanSchema],
    operatingHours: [operatingHoursSchema],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    totalMembers: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'pending', 'suspended', 'rejected'], default: 'pending' },
    isVerified: { type: Boolean, default: false },
    gymType: { type: String, default: 'General Fitness' },
    foundedYear: { type: Number },
    adminNote: { type: String, default: '' },
  },
  { timestamps: true }
);

gymSchema.index({ city: 1 });
gymSchema.index({ owner: 1 });
gymSchema.index({ status: 1 });

module.exports = mongoose.models.Gym || mongoose.model('Gym', gymSchema);
