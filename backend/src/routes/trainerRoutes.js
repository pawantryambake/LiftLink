/**
 * @file trainerRoutes.js
 * @description Public trainer browsing routes + trainer registration.
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { requireRole } = require('../middleware/roleMiddleware');
const Trainer = require('../models/Trainer');

// GET all active trainers (public)
router.get('/trainers', async (req, res) => {
  try {
    const { specialization, gymId, search, page = 1, limit = 20 } = req.query;
    const filter = { status: 'active' };
    if (specialization && specialization !== 'All') {
      filter.specializations = { $in: [specialization] };
    }
    if (gymId) filter.gym = gymId;

    let trainers = await Trainer.find(filter)
      .populate('user', 'name email avatar')
      .populate('gym', 'name city')
      .sort({ rating: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    if (search) {
      trainers = trainers.filter(
        (t) =>
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.specializations.some((s) => s.toLowerCase().includes(search.toLowerCase()))
      );
    }

    const total = await Trainer.countDocuments(filter);
    return res.status(200).json({ success: true, count: trainers.length, total, data: trainers });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// GET single trainer
router.get('/trainers/:id', async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id)
      .populate('user', 'name email avatar')
      .populate('gym', 'name city address');
    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found.' });
    return res.status(200).json({ success: true, data: trainer });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// Register as trainer (gym owner can register trainers for their gym)
router.post('/trainers', protect, requireRole('gymOwner', 'admin'), async (req, res) => {
  try {
    const Gym = require('../models/Gym');
    const gym = await Gym.findOne({ owner: req.user._id });
    const trainer = await Trainer.create({
      ...req.body,
      user: req.user._id,
      gym: req.body.gymId || gym?._id,
      status: 'pending',
    });
    return res.status(201).json({ success: true, message: 'Trainer registered. Pending verification.', data: trainer });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
