/**
 * @file gymOwnerController.js
 * @description Full Gym Owner module controller.
 * Handles gym CRUD, members, attendance, products, reviews, and analytics.
 */

const Gym = require('../../models/Gym');
const User = require('../../models/User');
const Membership = require('../../models/Membership');
const Attendance = require('../../models/Attendance');
const Product = require('../../models/Product');
const Review = require('../../models/Review');

// ─── GYM MANAGEMENT ─────────────────────────────────────────────

const getMyGym = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id }).populate('owner', 'name email');
    if (!gym) {
      return res.status(404).json({ success: false, message: 'No gym found. Create your gym profile first.' });
    }
    return res.status(200).json({ success: true, data: gym });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createGym = async (req, res) => {
  try {
    const existingGym = await Gym.findOne({ owner: req.user._id });
    if (existingGym) {
      return res.status(400).json({ success: false, message: 'You already have a gym. Update it instead.' });
    }
    const gym = await Gym.create({ ...req.body, owner: req.user._id, status: 'pending' });
    await User.findByIdAndUpdate(req.user._id, { gym: gym._id });
    return res.status(201).json({ success: true, message: 'Gym created. Pending admin verification.', data: gym });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateGym = async (req, res) => {
  try {
    const gym = await Gym.findOneAndUpdate(
      { owner: req.user._id },
      { ...req.body },
      { new: true, runValidators: true }
    );
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });
    return res.status(200).json({ success: true, message: 'Gym updated.', data: gym });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── MEMBERS ────────────────────────────────────────────────────

const getMembers = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const { status = 'all', page = 1, limit = 20, search = '' } = req.query;
    const filter = { gym: gym._id };
    if (status !== 'all') filter.status = status;

    let memberships = await Membership.find(filter)
      .populate('user', 'name email avatar phone age')
      .sort({ createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    if (search) {
      memberships = memberships.filter((m) =>
        m.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
        m.user?.email?.toLowerCase().includes(search.toLowerCase())
      );
    }

    const total = await Membership.countDocuments(filter);
    return res.status(200).json({ success: true, count: memberships.length, total, data: memberships });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const addMember = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const { userId, planName, price, durationDays, startDate } = req.body;
    const start = startDate ? new Date(startDate) : new Date();
    const end = new Date(start);
    end.setDate(end.getDate() + parseInt(durationDays));

    const membership = await Membership.create({
      user: userId, gym: gym._id, planName, price, durationDays,
      startDate: start, endDate: end, status: 'active',
    });

    await Gym.findByIdAndUpdate(gym._id, { $inc: { totalMembers: 1 } });
    await membership.populate('user', 'name email avatar');
    return res.status(201).json({ success: true, message: 'Member added.', data: membership });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateMember = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const membership = await Membership.findOneAndUpdate(
      { _id: req.params.id, gym: gym._id }, req.body, { new: true }
    ).populate('user', 'name email avatar');

    if (!membership) return res.status(404).json({ success: false, message: 'Membership not found.' });
    return res.status(200).json({ success: true, data: membership });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── ATTENDANCE ─────────────────────────────────────────────────

const getAttendance = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const { date, page = 1, limit = 30 } = req.query;
    const filter = { gym: gym._id };
    if (date) filter.date = date;

    const records = await Attendance.find(filter)
      .populate('user', 'name email avatar')
      .sort({ checkInTime: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    const total = await Attendance.countDocuments(filter);
    return res.status(200).json({ success: true, count: records.length, total, data: records });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const checkIn = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const { userId, membershipId, notes } = req.body;
    const today = new Date().toISOString().split('T')[0];

    const existing = await Attendance.findOne({ gym: gym._id, user: userId, date: today, checkOutTime: null });
    if (existing) return res.status(400).json({ success: false, message: 'Member already checked in today.' });

    const record = await Attendance.create({
      gym: gym._id, user: userId, membership: membershipId || null,
      checkInTime: new Date(), date: today, notes: notes || '',
    });

    await record.populate('user', 'name email avatar');
    return res.status(201).json({ success: true, message: 'Check-in recorded.', data: record });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const checkOut = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const record = await Attendance.findOneAndUpdate(
      { _id: req.params.id, gym: gym._id },
      { checkOutTime: new Date() },
      { new: true }
    ).populate('user', 'name email avatar');

    if (!record) return res.status(404).json({ success: false, message: 'Record not found.' });
    return res.status(200).json({ success: true, message: 'Check-out recorded.', data: record });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── PRODUCTS ───────────────────────────────────────────────────

const getProducts = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const { category, search } = req.query;
    const filter = { gym: gym._id };
    if (category && category !== 'All') filter.category = category;

    let products = await Product.find(filter).sort({ createdAt: -1 });
    if (search) products = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

    return res.status(200).json({ success: true, count: products.length, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const product = await Product.create({ ...req.body, gym: gym._id });
    return res.status(201).json({ success: true, message: 'Product added.', data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, gym: gym._id }, req.body, { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    return res.status(200).json({ success: true, message: 'Product updated.', data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const product = await Product.findOneAndDelete({ _id: req.params.id, gym: gym._id });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    return res.status(200).json({ success: true, message: 'Product deleted.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── REVIEWS ────────────────────────────────────────────────────

const getReviews = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const reviews = await Review.find({ gym: gym._id, status: 'active' })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 });

    const avgRating = reviews.length
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

    return res.status(200).json({ success: true, count: reviews.length, avgRating, data: reviews });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const replyToReview = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const review = await Review.findOneAndUpdate(
      { _id: req.params.id, gym: gym._id },
      { reply: req.body.reply, replyDate: new Date() },
      { new: true }
    ).populate('author', 'name avatar');

    if (!review) return res.status(404).json({ success: false, message: 'Review not found.' });
    return res.status(200).json({ success: true, message: 'Reply added.', data: review });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── ANALYTICS ──────────────────────────────────────────────────

const getAnalytics = async (req, res) => {
  try {
    const gym = await Gym.findOne({ owner: req.user._id });
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    const [totalMembers, activeMembers, totalRevenue, totalAttendance, totalProducts] =
      await Promise.all([
        Membership.countDocuments({ gym: gym._id }),
        Membership.countDocuments({ gym: gym._id, status: 'active' }),
        Membership.aggregate([{ $match: { gym: gym._id } }, { $group: { _id: null, total: { $sum: '$price' } } }]),
        Attendance.countDocuments({ gym: gym._id }),
        Product.countDocuments({ gym: gym._id, isActive: true }),
      ]);

    // Monthly attendance chart (last 6 months)
    const now = new Date();
    const monthlyAttendance = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const prefix = d.toISOString().slice(0, 7);
      const count = await Attendance.countDocuments({ gym: gym._id, date: { $regex: `^${prefix}` } });
      monthlyAttendance.push({ month: d.toLocaleString('default', { month: 'short' }), attendance: count });
    }

    return res.status(200).json({
      success: true,
      data: {
        gym: { name: gym.name, status: gym.status, rating: gym.rating },
        totalMembers, activeMembers,
        totalRevenue: totalRevenue[0]?.total || 0,
        totalAttendance, totalProducts, monthlyAttendance,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getMyGym, createGym, updateGym,
  getMembers, addMember, updateMember,
  getAttendance, checkIn, checkOut,
  getProducts, createProduct, updateProduct, deleteProduct,
  getReviews, replyToReview,
  getAnalytics,
};
