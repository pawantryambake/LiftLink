const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/user/authController');
const { getProfile, updateProfile, getWorkoutHistory } = require('../controllers/user/profileController');
const { bookMembership } = require('../controllers/user/gymController');
const { getNotifications, markNotificationAsRead } = require('../controllers/user/notificationController');
const { registerValidation, loginValidation } = require('../validators/userValidator');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @route   POST /register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/register', registerValidation, register);

/**
 * @route   POST /login
 * @desc    Authenticate user & return JWT token
 * @access  Public
 */
router.post('/login', loginValidation, login);

/**
 * @route   GET /profile
 * @desc    Get authenticated user profile
 * @access  Private
 */
router.get('/profile', authMiddleware, getProfile);

/**
 * @route   PUT /profile
 * @desc    Update authenticated user profile
 * @access  Private
 */
router.put('/profile', authMiddleware, updateProfile);

/**
 * @route   GET /workouts
 * @desc    Get authenticated user workout history
 * @access  Private
 */
router.get('/workouts', authMiddleware, getWorkoutHistory);

/**
 * @route   POST /book-membership
 * @desc    Book a gym membership for the authenticated user
 * @access  Private
 */
router.post('/book-membership', authMiddleware, bookMembership);

/**
 * @route   GET /notifications
 * @desc    Get user notifications
 * @access  Private
 */
router.get('/notifications', authMiddleware, getNotifications);

/**
 * @route   PUT /notifications/:id/read
 * @desc    Mark a specific notification as read
 * @access  Private
 */
router.put('/notifications/:id/read', authMiddleware, markNotificationAsRead);

module.exports = router;




