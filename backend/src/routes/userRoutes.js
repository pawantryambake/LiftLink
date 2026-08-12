/**
 * @file userRoutes.js
 * @description Express routes for auth and user module.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

// Auth controllers
const { register, login, getMe, logout } = require('../controllers/user/authController');

// Profile controllers
const {
  getProfile,
  updateProfile,
  completeOnboarding,
  getWorkouts,
  saveWorkout,
  deleteWorkout,
  getMemberships,
  getNotifications,
  markAllRead,
} = require('../controllers/user/profileController');

// ─── AUTH ROUTES ────────────────────────────────────────────────
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/auth/me', protect, getMe);
router.post('/auth/logout', protect, logout);

// ─── USER PROFILE ROUTES ────────────────────────────────────────
router.get('/user/profile', protect, requireRole('user', 'gymOwner', 'admin'), getProfile);
router.put('/user/profile', protect, requireRole('user', 'gymOwner', 'admin'), updateProfile);
router.post('/user/onboarding', protect, requireRole('user'), completeOnboarding);

// ─── WORKOUT ROUTES ─────────────────────────────────────────────
router.get('/user/workouts', protect, requireRole('user'), getWorkouts);
router.post('/user/workouts', protect, requireRole('user'), saveWorkout);
router.delete('/user/workouts/:id', protect, requireRole('user'), deleteWorkout);

// ─── MEMBERSHIP ROUTES ──────────────────────────────────────────
router.get('/user/memberships', protect, requireRole('user'), getMemberships);

// ─── NOTIFICATION ROUTES ────────────────────────────────────────
router.get('/user/notifications', protect, getNotifications);
router.put('/user/notifications/read-all', protect, markAllRead);

module.exports = router;
