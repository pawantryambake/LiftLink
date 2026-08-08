/**
 * @file userRoutes.js
 * @description Declares Express routing for user module.
 */

const express = require('express');
const router = express.Router();
const userController = require('../controllers/user/userController');

router.get('/health', (req, res) => res.json({ success: true, module: 'user' }));
router.get('/profile', userController.getUserProfile);
router.put('/profile', userController.updateUserProfile);

module.exports = router;
