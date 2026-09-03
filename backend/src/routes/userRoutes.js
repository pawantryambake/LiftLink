/**
 * @file userRoutes.js
 * @description Express routes for auth and user module.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Auth controllers
const { register, login, getMe, logout, forgotPassword, resetPassword } = require('../controllers/user/authController');

// Profile controllers
const {
  getProfile,
  updateProfile,
  uploadProfilePhoto,
  completeOnboarding,
  getWorkouts,
  saveWorkout,
  deleteWorkout,
  getMemberships,
  getNotifications,
  markAllRead,
  getProgressPhotos,
  uploadProgressPhoto,
} = require('../controllers/user/profileController');

// ─── AUTH ROUTES ────────────────────────────────────────────────
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/auth/me', protect, getMe);
router.post('/auth/logout', protect, logout);
router.post('/auth/forgot-password', forgotPassword);
router.post('/auth/reset-password', resetPassword);

// ─── USER PROFILE ROUTES ────────────────────────────────────────
router.get('/user/profile', protect, requireRole('user', 'gymOwner', 'admin'), getProfile);
router.put('/user/profile', protect, requireRole('user', 'gymOwner', 'admin'), updateProfile);
router.post('/user/profile/photo', protect, requireRole('user', 'gymOwner', 'admin'), upload.single('photo'), uploadProfilePhoto);
router.get('/user/progress-photos', protect, requireRole('user'), getProgressPhotos);
router.post('/user/progress-photos', protect, requireRole('user'), upload.single('photo'), uploadProgressPhoto);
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
