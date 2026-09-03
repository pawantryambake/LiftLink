/**
 * @file gymRoutes.js
 * @description Express routes for gym owner module and public gym browsing.
 * Supports location-aware nearby gym discovery in Pune and distance calculations.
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
const User = require('../models/User');

/**
 * Haversine formula to compute distance in km between two lat/lng coordinates
 */
function haversineDistance(lat1, lon1, lat2, lon2) {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 2.5;
  const R = 6371; // Earth radius in KM
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(1));
}

// Seed default Pune gyms if collection has no Pune gyms
const ensurePuneGyms = async () => {
  const count = await Gym.countDocuments({ city: new RegExp('^Pune$', 'i') });
  if (count === 0) {
    let owner = await User.findOne({ role: 'gymOwner' });
    if (!owner) {
      owner = await User.findOne({});
    }

    const defaultOwnerId = owner ? owner._id : '000000000000000000000001';

    const seedGyms = [
      {
        owner: defaultOwnerId,
        name: 'Alpha Power Fitness Pune',
        description: 'Premier powerlifting and strength training facility in Pune.',
        address: 'FC Road, Shivaji Nagar',
        city: 'Pune',
        state: 'Maharashtra',
        latitude: 18.5204,
        longitude: 73.8567,
        location: { type: 'Point', coordinates: [73.8567, 18.5204] },
        rating: 4.9,
        totalReviews: 142,
        price: '₹2,499/mo',
        openTime: '24 Hours',
        amenities: ['Free Weights', 'Cardio Zone', 'Showers', 'CrossFit', 'Parking'],
        status: 'active',
        isVerified: true,
      },
      {
        owner: defaultOwnerId,
        name: 'Gold\'s Gym Koregaon Park',
        description: 'Elite fitness club with state-of-the-art machines and personal trainers.',
        address: 'North Main Road, Koregaon Park',
        city: 'Pune',
        state: 'Maharashtra',
        latitude: 18.5362,
        longitude: 73.8967,
        location: { type: 'Point', coordinates: [73.8967, 18.5362] },
        rating: 4.8,
        totalReviews: 210,
        price: '₹3,200/mo',
        openTime: '06:00 AM - 11:00 PM',
        amenities: ['Free Weights', 'Cardio Zone', 'Swimming Pool', 'Showers', 'WiFi'],
        status: 'active',
        isVerified: true,
      },
      {
        owner: defaultOwnerId,
        name: 'Ozone Gym Station Viman Nagar',
        description: 'Modern functional training and body transformation gym.',
        address: 'Phoenix Road, Viman Nagar',
        city: 'Pune',
        state: 'Maharashtra',
        latitude: 18.5679,
        longitude: 73.9143,
        location: { type: 'Point', coordinates: [73.9143, 18.5679] },
        rating: 4.7,
        totalReviews: 95,
        price: '₹2,800/mo',
        openTime: '06:00 AM - 10:00 PM',
        amenities: ['Free Weights', 'Cardio Zone', 'Yoga Studio', 'Parking'],
        status: 'active',
        isVerified: true,
      },
      {
        owner: defaultOwnerId,
        name: 'Iron Temple CrossFit Baner',
        description: 'High-intensity CrossFit box & functional fitness arena.',
        address: 'Baner Road, Baner',
        city: 'Pune',
        state: 'Maharashtra',
        latitude: 18.5590,
        longitude: 73.7868,
        location: { type: 'Point', coordinates: [73.7868, 18.5590] },
        rating: 4.9,
        totalReviews: 88,
        price: '₹2,999/mo',
        openTime: '05:30 AM - 10:30 PM',
        amenities: ['CrossFit', 'Free Weights', 'Personal Trainer', 'Showers'],
        status: 'active',
        isVerified: true,
      },
      {
        owner: defaultOwnerId,
        name: 'Nitro Fitness Kothrud',
        description: 'Comprehensive fitness studio with cardio, strength, and group classes.',
        address: 'Paud Road, Kothrud',
        city: 'Pune',
        state: 'Maharashtra',
        latitude: 18.5074,
        longitude: 73.8077,
        location: { type: 'Point', coordinates: [73.8077, 18.5074] },
        rating: 4.6,
        totalReviews: 120,
        price: '₹2,150/mo',
        openTime: '06:00 AM - 10:00 PM',
        amenities: ['Free Weights', 'Cardio Zone', 'Parking', 'Showers'],
        status: 'active',
        isVerified: true,
      },
    ];

    await Gym.insertMany(seedGyms);
  }
};

// ─── PUBLIC GYM ROUTES ──────────────────────────────────────────

// GET /api/gyms/nearby — Location-aware nearby gyms with actual distance calculation
router.get('/gyms/nearby', async (req, res) => {
  try {
    await ensurePuneGyms();

    let { lat, lng, radius = 50, city } = req.query;
    let userLat = parseFloat(lat) || 18.5204; // Default Pune Center Lat
    let userLng = parseFloat(lng) || 73.8567; // Default Pune Center Lng

    const filter = { status: 'active' };
    if (city && city !== 'All') {
      filter.city = new RegExp(`^${city}$`, 'i');
    }

    const gyms = await Gym.find(filter).populate('owner', 'name email');

    const formattedGyms = gyms.map((gym) => {
      const gObj = gym.toObject();
      const gLat = gObj.latitude || (gObj.location?.coordinates ? gObj.location.coordinates[1] : 18.5204);
      const gLng = gObj.longitude || (gObj.location?.coordinates ? gObj.location.coordinates[0] : 73.8567);

      const dist = haversineDistance(userLat, userLng, gLat, gLng);

      return {
        ...gObj,
        distanceKm: dist,
        distance: `${dist} km`,
      };
    });

    // Sort by distance ascending
    formattedGyms.sort((a, b) => a.distanceKm - b.distanceKm);

    return res.status(200).json({
      success: true,
      userLocation: { lat: userLat, lng: userLng },
      count: formattedGyms.length,
      data: formattedGyms,
    });
  } catch (error) {
    console.error('Error in /api/gyms/nearby:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/gyms — General gym list with optional city filter & distance sort
router.get('/gyms', async (req, res) => {
  try {
    await ensurePuneGyms();

    const { city, status = 'active', search, lat, lng, page = 1, limit = 50 } = req.query;
    const filter = { status };

    if (city && city !== 'All') {
      filter.city = new RegExp(`^${city}$`, 'i');
    }

    let gyms = await Gym.find(filter)
      .populate('owner', 'name email')
      .sort({ rating: -1, createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    if (search) {
      gyms = gyms.filter((g) =>
        g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.city.toLowerCase().includes(search.toLowerCase()) ||
        g.address.toLowerCase().includes(search.toLowerCase())
      );
    }

    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);

    const data = gyms.map((g) => {
      const gObj = g.toObject();
      let dist = 2.5;
      if (!isNaN(userLat) && !isNaN(userLng)) {
        const gLat = gObj.latitude || (gObj.location?.coordinates ? gObj.location.coordinates[1] : 18.5204);
        const gLng = gObj.longitude || (gObj.location?.coordinates ? gObj.location.coordinates[0] : 73.8567);
        dist = haversineDistance(userLat, userLng, gLat, gLng);
      }
      return {
        ...gObj,
        distanceKm: dist,
        distance: `${dist} km`,
      };
    });

    if (!isNaN(userLat) && !isNaN(userLng)) {
      data.sort((a, b) => a.distanceKm - b.distanceKm);
    }

    const total = await Gym.countDocuments(filter);
    return res.status(200).json({ success: true, count: data.length, total, data });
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
    await Gym.findByIdAndUpdate(gym._id, { rating: parseFloat(avgRating.toFixed(1)), totalReviews: allReviews.length });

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
    end.setDate(end.getDate() + parseInt(durationDays || 30));

    const membership = await Membership.create({
      user: req.user._id, gym: gym._id,
      planName: planName || 'Standard Membership', price: price || 2500, durationDays: durationDays || 30,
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
