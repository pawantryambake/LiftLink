/**
 * @file gymRoutes.js
 * @description Declares Express routing for gym owner operations.
 */

const express = require('express');
const router = express.Router();
const gymOwnerController = require('../controllers/gymOwner/gymOwnerController');

router.get('/health', (req, res) => res.json({ success: true, module: 'gymOwner' }));
router.get('/dashboard', gymOwnerController.getGymDashboard);

module.exports = router;
