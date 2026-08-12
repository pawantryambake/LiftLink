/**
 * @file partnerRoutes.js
 * @description Express routes for AI Partner Matching and Connections.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getPartnerMatches,
  getPartnerProfile,
  updatePartnerPreferences,
  sendMatchRequest,
  respondToRequest,
  getUserPartners
} = require('../controllers/partner/partnerController');

router.use(protect);

router.get('/partners', getPartnerMatches);
router.get('/partners/:id', getPartnerProfile);
router.put('/user/partner-profile', updatePartnerPreferences);
router.post('/partners/:id/request', sendMatchRequest);
router.put('/partners/requests/:id', respondToRequest);
router.get('/user/partners', getUserPartners);

module.exports = router;
