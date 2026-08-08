/**
 * @file notificationRoutes.js
 * @description Declares Express routing for user notifications.
 */

const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification/notificationController');

router.get('/health', (req, res) => res.json({ success: true, module: 'notification' }));
router.get('/', notificationController.getNotifications);

module.exports = router;
