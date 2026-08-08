/**
 * @file workoutRoutes.js
 * @description Declares Express routing for exercise logging.
 */

const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workout/workoutController');

router.get('/health', (req, res) => res.json({ success: true, module: 'workout' }));
router.get('/', workoutController.getWorkouts);

module.exports = router;
