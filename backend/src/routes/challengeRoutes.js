/**
 * @file challengeRoutes.js
 * @description Declares Express routing for fitness challenges.
 */

const express = require('express');
const router = express.Router();
const challengeController = require('../controllers/challenge/challengeController');

router.get('/health', (req, res) => res.json({ success: true, module: 'challenge' }));
router.get('/', challengeController.getChallenges);

module.exports = router;
