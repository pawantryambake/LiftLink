/**
 * @file gymRoutes.js
 * @description Express routes for gym owner module and public gym browsing.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');

const {
  getMyGym, createGym, updateGym,
  getMembers, addMember, updateMember,
  getAttendance, checkIn, checkOut,
  getProducts, createProduct, updateProduct, deleteProduct,
  getReviews, replyToReview,
  getAnalytics,
} = require('../controllers/gymOwner/gymOwnerController');

const Gym = require('../models/Gym');
const Review = require('../models/Review');

// ─── PUBLIC GYM ROUTES ──────────────────────────────────────────
router.get('/gyms', async (req, res) => {
  try {
    const { city, status = 'active', search, page = 1, limit = 20 } = req.query;
    const filter = { status };
    if (city && city !== 'All') filter.city = city;

    let gyms = await Gym.find(filter)
      .populate('owner', 'name email')
      .sort({ rating: -1, createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    if (search) {
      gyms = gyms.filter((g) =>
        g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.city.toLowerCase().includes(search.toLowerCase())
      );
    }

    const total = await Gym.countDocuments(filter);
    return res.status(200).json({ success: true, count: gyms.length, total, data: gyms });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/gyms/:id', async (req, res) => {
  try {
    const gym = await Gym.findById(req.params.id).populate('owner', 'name email');
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const reviews = await Review.find({ gym: gym._id, status: 'active' })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(10);

    return res.status(200).json({ success: true, data: gym, reviews });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// Post a review (authenticated users)
router.post('/gyms/:id/reviews', protect, requireRole('user'), async (req, res) => {
  try {
    const gym = await Gym.findById(req.params.id);
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const review = await Review.create({
      author: req.user._id,
      gym: gym._id,
      rating: req.body.rating,
      comment: req.body.comment,
    });

    // Update gym rating
    const allReviews = await Review.find({ gym: gym._id, status: 'active' });
    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await Gym.findByIdAndUpdate(gym._id, { rating: avgRating.toFixed(1), totalReviews: allReviews.length });

    await review.populate('author', 'name avatar');
    return res.status(201).json({ success: true, message: 'Review submitted.', data: review });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// Join gym membership (authenticated users)
router.post('/gyms/:id/join', protect, requireRole('user'), async (req, res) => {
  try {
    const Membership = require('../models/Membership');
    const gym = await Gym.findById(req.params.id);
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const { planName, price, durationDays } = req.body;
    const start = new Date();
    const end = new Date(start);
    end.setDate(end.getDate() + parseInt(durationDays));

    const membership = await Membership.create({
      user: req.user._id, gym: gym._id,
      planName, price, durationDays,
      startDate: start, endDate: end, status: 'active',
    });

    await Gym.findByIdAndUpdate(gym._id, { $inc: { totalMembers: 1 } });
    return res.status(201).json({ success: true, message: 'Membership activated.', data: membership });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// ─── GYM OWNER PROTECTED ROUTES ─────────────────────────────────
const ownerOnly = [protect, requireRole('gymOwner')];

router.get('/owner/gym', ...ownerOnly, getMyGym);
router.post('/owner/gym', ...ownerOnly, createGym);
router.put('/owner/gym', ...ownerOnly, updateGym);

router.get('/owner/members', ...ownerOnly, getMembers);
router.post('/owner/members', ...ownerOnly, addMember);
router.put('/owner/members/:id', ...ownerOnly, updateMember);

router.get('/owner/attendance', ...ownerOnly, getAttendance);
router.post('/owner/attendance/checkin', ...ownerOnly, checkIn);
router.put('/owner/attendance/:id/checkout', ...ownerOnly, checkOut);

router.get('/owner/products', ...ownerOnly, getProducts);
router.post('/owner/products', ...ownerOnly, createProduct);
router.put('/owner/products/:id', ...ownerOnly, updateProduct);
router.delete('/owner/products/:id', ...ownerOnly, deleteProduct);

router.get('/owner/reviews', ...ownerOnly, getReviews);
router.post('/owner/reviews/:id/reply', ...ownerOnly, replyToReview);

router.get('/owner/analytics', ...ownerOnly, getAnalytics);

module.exports = router;
