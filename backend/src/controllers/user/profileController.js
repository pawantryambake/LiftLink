/**
 * @file profileController.js
 * @description User profile management controller.
 */

const User = require('../../models/User');
const Workout = require('../../models/Workout');
const Membership = require('../../models/Membership');
const Notification = require('../../models/Notification');

/**
 * @desc    Get current user profile
 * @route   GET /api/user/profile
 * @access  Private
 */
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('gym', 'name city status rating');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    console.error('GetProfile error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/user/profile
 * @access  Private
 */
const updateProfile = async (req, res) => {
  try {
    const { name, bio, phone, age, weight, height, fitnessLevel, fitnessGoals, preferredWorkoutTypes, location, avatar } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (name !== undefined) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (phone !== undefined) user.phone = phone;
    if (age !== undefined) user.age = age;
    if (weight !== undefined) user.weight = weight;
    if (height !== undefined) user.height = height;
    if (fitnessLevel !== undefined) user.fitnessLevel = fitnessLevel;
    if (fitnessGoals !== undefined) user.fitnessGoals = fitnessGoals;
    if (preferredWorkoutTypes !== undefined) user.preferredWorkoutTypes = preferredWorkoutTypes;
    if (location !== undefined) {
      if (typeof location === 'string') {
        user.location = { city: location, state: '' };
      } else if (typeof location === 'object') {
        user.location = { city: location.city || '', state: location.state || '' };
      }
    }
    if (avatar !== undefined) user.avatar = avatar;

    await user.save();

    const updatedUser = await User.findById(user._id).select('-password');
    return res.status(200).json({ success: true, message: 'Profile updated.', data: updatedUser });
  } catch (error) {
    console.error('UpdateProfile error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Complete onboarding
 * @route   POST /api/user/onboarding
 * @access  Private
 */
const completeOnboarding = async (req, res) => {
  try {
    const { fitnessLevel, fitnessGoals, preferredWorkoutTypes, age, weight, height } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    user.fitnessLevel = fitnessLevel || user.fitnessLevel;
    user.fitnessGoals = fitnessGoals || user.fitnessGoals;
    user.preferredWorkoutTypes = preferredWorkoutTypes || user.preferredWorkoutTypes;
    if (age) user.age = age;
    if (weight) user.weight = weight;
    if (height) user.height = height;
    user.onboardingCompleted = true;

    await user.save();
    return res.status(200).json({ success: true, message: 'Onboarding completed.' });
  } catch (error) {
    console.error('Onboarding error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get user workout history
 * @route   GET /api/user/workouts
 * @access  Private
 */
const getWorkouts = async (req, res) => {
  try {
    const { type, limit = 20, page = 1 } = req.query;
    const filter = { user: req.user._id };
    if (type && type !== 'all') filter.type = type;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [workouts, total] = await Promise.all([
      Workout.find(filter).sort({ completedAt: -1 }).skip(skip).limit(parseInt(limit)),
      Workout.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: workouts.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      data: workouts,
    });
  } catch (error) {
    console.error('GetWorkouts error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Save a new workout
 * @route   POST /api/user/workouts
 * @access  Private
 */
const saveWorkout = async (req, res) => {
  try {
    const { title, description, type, exercises, totalDuration, totalCalories, difficulty, notes } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Workout title is required.' });
    }

    const workout = await Workout.create({
      user: req.user._id,
      title,
      description,
      type: type || 'custom',
      exercises: exercises || [],
      totalDuration: totalDuration || 0,
      totalCalories: totalCalories || 0,
      difficulty: difficulty || 'moderate',
      notes: notes || '',
      completedAt: new Date(),
    });

    return res.status(201).json({ success: true, message: 'Workout saved.', data: workout });
  } catch (error) {
    console.error('SaveWorkout error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Delete a workout
 * @route   DELETE /api/user/workouts/:id
 * @access  Private
 */
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, user: req.user._id });
    if (!workout) {
      return res.status(404).json({ success: false, message: 'Workout not found.' });
    }
    await workout.deleteOne();
    return res.status(200).json({ success: true, message: 'Workout deleted.' });
  } catch (error) {
    console.error('DeleteWorkout error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get user's active memberships
 * @route   GET /api/user/memberships
 * @access  Private
 */
const getMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find({ user: req.user._id })
      .populate('gym', 'name city address phone images rating')
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, count: memberships.length, data: memberships });
  } catch (error) {
    console.error('GetMemberships error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get user notifications
 * @route   GET /api/user/notifications
 * @access  Private
 */
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);

    const unreadCount = await Notification.countDocuments({ recipient: req.user._id, isRead: false });

    return res.status(200).json({ success: true, data: notifications, unreadCount });
  } catch (error) {
    console.error('GetNotifications error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Mark notifications as read
 * @route   PUT /api/user/notifications/read-all
 * @access  Private
 */
const markAllRead = async (req, res) => {
  try {
    await Notification.updateMany({ recipient: req.user._id, isRead: false }, { isRead: true });
    return res.status(200).json({ success: true, message: 'All notifications marked as read.' });
  } catch (error) {
    console.error('MarkAllRead error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  completeOnboarding,
  getWorkouts,
  saveWorkout,
  deleteWorkout,
  getMemberships,
  getNotifications,
  markAllRead,
};
