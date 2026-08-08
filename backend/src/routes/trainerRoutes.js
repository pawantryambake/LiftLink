/**
 * @file trainerRoutes.js
 * @description Declares Express routing for trainer profiles search.
 */

const express = require('express');
const router = express.Router();
const trainerController = require('../controllers/trainer/trainerController');

router.get('/health', (req, res) => res.json({ success: true, module: 'trainer' }));
router.get('/profile', trainerController.getTrainerProfile);

module.exports = router;
