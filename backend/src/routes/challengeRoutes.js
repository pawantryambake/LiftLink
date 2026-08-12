/**
 * @file challengeRoutes.js
 * @description Express routes for Fitness Challenges.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getChallenges,
  getChallengeById,
  joinChallenge,
  leaveChallenge,
  getUserChallenges,
  updateProgress
} = require('../controllers/challenge/challengeController');

// Public browsing
router.get('/challenges', getChallenges);
router.get('/challenges/:id', getChallengeById);

// Protected actions
router.post('/challenges/:id/join', protect, joinChallenge);
router.delete('/challenges/:id/leave', protect, leaveChallenge);
router.get('/user/challenges', protect, getUserChallenges);
router.put('/user/challenges/:id/progress', protect, updateProgress);

module.exports = router;
