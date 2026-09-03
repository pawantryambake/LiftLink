/**
 * @file CommunityPost.js
 * @description Community Post Mongoose Schema supporting photo posts.
 */

const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const communityPostSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, default: '', trim: true },
    img: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    partner: { type: String, default: '' },
    workoutDetails: {
      gym: { type: String, default: '' },
      duration: { type: String, default: '' },
      calories: { type: String, default: '' },
      activity: { type: String, default: '' },
    },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [commentSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.models.CommunityPost || mongoose.model('CommunityPost', communityPostSchema);
