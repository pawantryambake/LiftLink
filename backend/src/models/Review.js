/**
 * @file Review.js
 * @description Full Mongoose schema for Reviews on gyms and trainers.
 */

const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', default: null },
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer', default: null },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: '' },
    reply: { type: String, default: '' },        // gym owner response
    replyDate: { type: Date, default: null },
    isVerified: { type: Boolean, default: true }, // verified membership purchase
    helpfulCount: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'hidden', 'flagged'], default: 'active' },
  },
  { timestamps: true }
);

reviewSchema.index({ gym: 1 });
reviewSchema.index({ trainer: 1 });
reviewSchema.index({ author: 1 });

module.exports = mongoose.models.Review || mongoose.model('Review', reviewSchema);
