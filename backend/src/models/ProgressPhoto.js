/**
 * @file ProgressPhoto.js
 * @description Mongoose model for User Progress Tracker photos.
 */

const mongoose = require('mongoose');

const progressPhotoSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    img: {
      type: String,
      required: true,
    },
    month: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.ProgressPhoto || mongoose.model('ProgressPhoto', progressPhotoSchema);
