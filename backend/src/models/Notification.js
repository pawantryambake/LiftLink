/**
 * @file Notification.js
 * @description Full Mongoose schema for user notifications.
 */

const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['membership', 'attendance', 'review', 'report', 'workout', 'partner', 'system', 'gym', 'challenge'],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    link: { type: String, default: '' },
    icon: { type: String, default: '' },
    data: { type: mongoose.Schema.Types.Mixed, default: {} }, // extra payload
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, isRead: 1 });
notificationSchema.index({ recipient: 1, createdAt: -1 });

module.exports = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
