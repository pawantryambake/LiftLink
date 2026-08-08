/**
 * @file adminRoutes.js
 * @description Declares Express routing for admin module.
 */

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin/adminController');

router.get('/health', (req, res) => res.json({ success: true, module: 'admin' }));
router.get('/dashboard', adminController.getAdminDashboard);
router.get('/stats', adminController.getSystemStats);

module.exports = router;
