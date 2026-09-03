/**
 * @file User.js
 * @description Full Mongoose schema for User profiles.
 * Handles all three roles: user, gymOwner, admin
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ['user', 'gymOwner', 'admin'], default: 'user' },
    avatar: { type: String, default: '' },
    phone: { type: String, default: '' },
    bio: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
    accountStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'suspended'],
      default: 'pending',
    },
    gymName: { type: String, default: '' },

    // Fitness profile (users)
    fitnessLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced', ''], default: '' },
    fitnessGoals: [{ type: String }],
    preferredWorkoutTypes: [{ type: String }],
    age: { type: Number },
    weight: { type: Number },
    height: { type: Number },
    location: {
      city: { type: String, default: '' },
      state: { type: String, default: '' },
    },

    // Gym owner reference
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', default: null },

    // Onboarding flag
    onboardingCompleted: { type: Boolean, default: false },

    // Notification preferences
    notificationPrefs: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

// Pre-save hook: hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Instance method: compare plain password with hashed
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
