/**
 * @file Message.js
 * @description Message Mongoose Schema for Chat.
 */

const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    content: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    messageType: { type: String, enum: ['text', 'invite', 'system'], default: 'text' },
    invitation: {
      title: { type: String, default: '' },
      location: { type: String, default: '' },
      time: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Message || mongoose.model('Message', messageSchema);
