/**
 * @file chatRoutes.js
 * @description Express routes for Chat & Real-Time Messaging.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getConversations,
  getMessages,
  sendMessage,
  startConversation,
  markAsRead
} = require('../controllers/chat/chatController');

router.use(protect);

router.get('/chat/conversations', getConversations);
router.get('/chat/conversations/:id/messages', getMessages);
router.post('/chat/messages', sendMessage);
router.post('/chat/start', startConversation);
router.put('/chat/conversations/:id/read', markAsRead);

module.exports = router;
