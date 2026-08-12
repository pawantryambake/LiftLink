/**
 * @file adminRoutes.js
 * @description Express routes for the Admin module.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

const {
  getAdminDashboard, getSystemStats,
  getUsers, getUserById, createUser, updateUserStatus, deleteUser,
  getGymOwners, createGymOwner, updateGymOwnerStatus,
  getGyms, updateGymStatus, deleteGym,
  getTrainers, updateTrainerStatus,
  getReports, createReport, updateReport,
  getPlatformAnalytics,
} = require('../controllers/admin/adminController');

const adminOnly = [protect, requireRole('admin')];

// Health check
router.get('/health', (req, res) => res.json({ success: true, module: 'admin' }));

// ─── DASHBOARD ──────────────────────────────────────────────────
router.get('/dashboard', ...adminOnly, getAdminDashboard);
router.get('/stats', ...adminOnly, getSystemStats);

// ─── USERS ──────────────────────────────────────────────────────
router.get('/users', ...adminOnly, getUsers);
router.get('/users/:id', ...adminOnly, getUserById);
router.post('/users', ...adminOnly, createUser);
router.put('/users/:id/status', ...adminOnly, updateUserStatus);
router.delete('/users/:id', ...adminOnly, deleteUser);

// ─── GYM OWNERS ─────────────────────────────────────────────────
router.get('/gym-owners', ...adminOnly, getGymOwners);
router.post('/gym-owners', ...adminOnly, createGymOwner);
router.put('/gym-owners/:id/status', ...adminOnly, updateGymOwnerStatus);

// ─── GYMS ───────────────────────────────────────────────────────
router.get('/gyms', ...adminOnly, getGyms);
router.put('/gyms/:id/status', ...adminOnly, updateGymStatus);
router.delete('/gyms/:id', ...adminOnly, deleteGym);

// ─── TRAINERS ───────────────────────────────────────────────────
router.get('/trainers', ...adminOnly, getTrainers);
router.put('/trainers/:id/status', ...adminOnly, updateTrainerStatus);

// ─── REPORTS ────────────────────────────────────────────────────
router.get('/reports', ...adminOnly, getReports);
router.post('/reports', protect, createReport);          // any logged-in user can file a report
router.put('/reports/:id', ...adminOnly, updateReport);

// ─── ANALYTICS ──────────────────────────────────────────────────
router.get('/analytics', ...adminOnly, getPlatformAnalytics);

module.exports = router;
