/**
 * @file chatRoutes.js
 * @description Declares Express routing for user messaging.
 */

const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chat/chatController');

router.get('/health', (req, res) => res.json({ success: true, module: 'chat' }));
router.get('/', chatController.getMessages);

module.exports = router;
