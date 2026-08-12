/**
 * @file adminController.js
 * @description Full Admin module controller.
 * Handles users, gym owners, gyms, trainers, reports, and platform analytics.
 */

const User = require('../../models/User');
const Gym = require('../../models/Gym');
const Trainer = require('../../models/Trainer');
const Membership = require('../../models/Membership');
const Attendance = require('../../models/Attendance');
const Report = require('../../models/Report');
const Review = require('../../models/Review');
const Notification = require('../../models/Notification');

// ─── DASHBOARD ──────────────────────────────────────────────────

const getAdminDashboard = async (req, res) => {
  try {
    const [totalUsers, totalGymOwners, totalGyms, totalTrainers, pendingGyms, pendingReports, totalMemberships] =
      await Promise.all([
        User.countDocuments({ role: 'user' }),
        User.countDocuments({ role: 'gymOwner' }),
        Gym.countDocuments(),
        Trainer.countDocuments(),
        Gym.countDocuments({ status: 'pending' }),
        Report.countDocuments({ status: 'Pending' }),
        Membership.countDocuments({ status: 'active' }),
      ]);

    // Revenue from memberships
    const revenueAgg = await Membership.aggregate([{ $group: { _id: null, total: { $sum: '$price' } } }]);
    const totalRevenue = revenueAgg[0]?.total || 0;

    return res.status(200).json({
      success: true,
      data: {
        totalUsers, totalGymOwners, totalGyms, totalTrainers,
        pendingGyms, pendingReports, totalMemberships, totalRevenue,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getSystemStats = async (req, res) => {
  try {
    // Monthly new users (last 6 months)
    const now = new Date();
    const userGrowth = [];
    for (let i = 5; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const count = await User.countDocuments({ createdAt: { $gte: start, $lte: end } });
      userGrowth.push({ month: start.toLocaleString('default', { month: 'short' }), users: count });
    }

    const gymsByStatus = await Gym.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);

    return res.status(200).json({ success: true, data: { userGrowth, gymsByStatus } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── USERS ──────────────────────────────────────────────────────

const getUsers = async (req, res) => {
  try {
    const { role = 'user', status, search, page = 1, limit = 20 } = req.query;
    const filter = { role };
    if (status && status !== 'all') filter.isActive = status === 'active';

    let users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    if (search) {
      users = users.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    const total = await User.countDocuments(filter);
    return res.status(200).json({ success: true, count: users.length, total, data: users });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password').populate('gym', 'name city status');
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).json({ success: false, message: 'Email already registered.' });

    const user = await User.create({ name, email, password, role: role || 'user' });
    const result = await User.findById(user._id).select('-password');
    return res.status(201).json({ success: true, message: 'User created.', data: result });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateUserStatus = async (req, res) => {
  try {
    const { isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id, { isActive }, { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    return res.status(200).json({ success: true, message: `User ${isActive ? 'activated' : 'suspended'}.`, data: user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    return res.status(200).json({ success: true, message: 'User deleted.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── GYM OWNERS ─────────────────────────────────────────────────

const getGymOwners = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const filter = { role: 'gymOwner' };
    if (status && status !== 'all') filter.isActive = status === 'active';

    let owners = await User.find(filter)
      .select('-password')
      .populate('gym', 'name city status isVerified rating totalMembers')
      .sort({ createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    if (search) {
      owners = owners.filter(
        (o) =>
          o.name.toLowerCase().includes(search.toLowerCase()) ||
          o.email.toLowerCase().includes(search.toLowerCase()) ||
          o.gym?.name?.toLowerCase().includes(search.toLowerCase())
      );
    }

    const total = await User.countDocuments({ role: 'gymOwner' });
    return res.status(200).json({ success: true, count: owners.length, total, data: owners });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createGymOwner = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(400).json({ success: false, message: 'Email already registered.' });

    const user = await User.create({ name, email, password, role: 'gymOwner' });
    const result = await User.findById(user._id).select('-password');
    return res.status(201).json({ success: true, message: 'Gym owner created.', data: result });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateGymOwnerStatus = async (req, res) => {
  try {
    const { isActive } = req.body;
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'gymOwner' },
      { isActive },
      { new: true }
    ).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'Gym owner not found.' });
    return res.status(200).json({ success: true, message: `Gym owner ${isActive ? 'activated' : 'suspended'}.`, data: user });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── GYMS ───────────────────────────────────────────────────────

const getGyms = async (req, res) => {
  try {
    const { status, city, search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (city && city !== 'All') filter.city = city;

    let gyms = await Gym.find(filter)
      .populate('owner', 'name email')
      .sort({ createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    if (search) {
      gyms = gyms.filter(
        (g) =>
          g.name.toLowerCase().includes(search.toLowerCase()) ||
          g.city.toLowerCase().includes(search.toLowerCase()) ||
          g.owner?.name?.toLowerCase().includes(search.toLowerCase())
      );
    }

    const total = await Gym.countDocuments(filter);
    return res.status(200).json({ success: true, count: gyms.length, total, data: gyms });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateGymStatus = async (req, res) => {
  try {
    const { status, adminNote } = req.body;
    const gym = await Gym.findByIdAndUpdate(
      req.params.id,
      { status, isVerified: status === 'active', adminNote: adminNote || '' },
      { new: true }
    ).populate('owner', 'name email');
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });

    // Notify gym owner
    await Notification.create({
      recipient: gym.owner._id,
      type: 'gym',
      title: `Gym ${status === 'active' ? 'Approved' : 'Status Updated'}`,
      message: `Your gym "${gym.name}" has been ${status}${adminNote ? `. Note: ${adminNote}` : '.'}`,
    });

    return res.status(200).json({ success: true, message: `Gym status updated to ${status}.`, data: gym });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteGym = async (req, res) => {
  try {
    const gym = await Gym.findByIdAndDelete(req.params.id);
    if (!gym) return res.status(404).json({ success: false, message: 'Gym not found.' });
    return res.status(200).json({ success: true, message: 'Gym deleted.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── TRAINERS ───────────────────────────────────────────────────

const getTrainers = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;

    let trainers = await Trainer.find(filter)
      .populate('user', 'name email avatar')
      .populate('gym', 'name city')
      .sort({ createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    if (search) {
      trainers = trainers.filter(
        (t) =>
          t.name.toLowerCase().includes(search.toLowerCase()) ||
          t.user?.email?.toLowerCase().includes(search.toLowerCase()) ||
          t.gym?.name?.toLowerCase().includes(search.toLowerCase())
      );
    }

    const total = await Trainer.countDocuments(filter);
    return res.status(200).json({ success: true, count: trainers.length, total, data: trainers });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateTrainerStatus = async (req, res) => {
  try {
    const { status, adminNote } = req.body;
    const trainer = await Trainer.findByIdAndUpdate(
      req.params.id,
      { status, isVerified: status === 'active', adminNote: adminNote || '' },
      { new: true }
    ).populate('user', 'name email').populate('gym', 'name');
    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found.' });
    return res.status(200).json({ success: true, message: `Trainer ${status}.`, data: trainer });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── REPORTS ────────────────────────────────────────────────────

const getReports = async (req, res) => {
  try {
    const { status, category, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status && status !== 'all') filter.status = status;
    if (category && category !== 'All') filter.category = category;

    const reports = await Report.find(filter)
      .populate('reporter', 'name email avatar')
      .populate('reportedUser', 'name email')
      .populate('reportedGym', 'name city')
      .sort({ createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    const total = await Report.countDocuments(filter);
    return res.status(200).json({ success: true, count: reports.length, total, data: reports });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createReport = async (req, res) => {
  try {
    const report = await Report.create({ ...req.body, reporter: req.user._id });
    return res.status(201).json({ success: true, message: 'Report submitted.', data: report });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateReport = async (req, res) => {
  try {
    const { status, adminNote } = req.body;
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status, adminNote, resolvedBy: req.user._id, resolvedAt: new Date() },
      { new: true }
    );
    if (!report) return res.status(404).json({ success: false, message: 'Report not found.' });
    return res.status(200).json({ success: true, message: `Report ${status}.`, data: report });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ─── PLATFORM ANALYTICS ──────────────────────────────────────────

const getPlatformAnalytics = async (req, res) => {
  try {
    const [totalUsers, totalGymOwners, totalGyms, totalTrainers, totalRevenue, activeMembers] =
      await Promise.all([
        User.countDocuments({ role: 'user' }),
        User.countDocuments({ role: 'gymOwner' }),
        Gym.countDocuments(),
        Trainer.countDocuments(),
        Membership.aggregate([{ $group: { _id: null, total: { $sum: '$price' } } }]),
        Membership.countDocuments({ status: 'active' }),
      ]);

    // Monthly user growth (last 12 months)
    const now = new Date();
    const monthlyGrowth = [];
    for (let i = 11; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const [users, gyms] = await Promise.all([
        User.countDocuments({ role: 'user', createdAt: { $gte: start, $lte: end } }),
        Gym.countDocuments({ createdAt: { $gte: start, $lte: end } }),
      ]);
      monthlyGrowth.push({ month: start.toLocaleString('default', { month: 'short' }), users, gyms });
    }

    const gymsByStatus = await Gym.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const gymsByCity = await Gym.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalUsers, totalGymOwners, totalGyms, totalTrainers,
        totalRevenue: totalRevenue[0]?.total || 0,
        activeMembers,
        monthlyGrowth, gymsByStatus, gymsByCity,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAdminDashboard, getSystemStats,
  getUsers, getUserById, createUser, updateUserStatus, deleteUser,
  getGymOwners, createGymOwner, updateGymOwnerStatus,
  getGyms, updateGymStatus, deleteGym,
  getTrainers, updateTrainerStatus,
  getReports, createReport, updateReport,
  getPlatformAnalytics,
};
