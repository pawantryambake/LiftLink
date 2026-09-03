/**
 * @file profileController.js
 * @description User profile management controller.
 */

const User = require('../../models/User');
const Workout = require('../../models/Workout');
const Membership = require('../../models/Membership');
const Notification = require('../../models/Notification');
const ProgressPhoto = require('../../models/ProgressPhoto');
const { uploadImage } = require('../../services/cloudinaryService');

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
    return res.status(500).json({ success: false, message: 'Server error updating profile.', error: error.message });
  }
};

/**
 * @desc    Upload user profile photo
 * @route   POST /api/user/profile/photo
 * @access  Private
 */
const uploadProfilePhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please select an image file to upload.' });
    }

    const uploadResult = await uploadImage(req.file.buffer, 'liftlink/avatars');
    const photoUrl = uploadResult.url;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    user.avatar = photoUrl;
    await user.save();

    const updatedUser = await User.findById(user._id).select('-password');

    return res.status(200).json({
      success: true,
      message: 'Profile photo updated successfully.',
      photoUrl,
      user: updatedUser,
      data: updatedUser,
    });
  } catch (error) {
    console.error('UploadProfilePhoto error:', error);
    return res.status(500).json({ success: false, message: 'Failed to upload profile photo.', error: error.message });
  }
};

/**
 * @desc    Complete onboarding process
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

    if (fitnessLevel) user.fitnessLevel = fitnessLevel;
    if (fitnessGoals) user.fitnessGoals = fitnessGoals;
    if (preferredWorkoutTypes) user.preferredWorkoutTypes = preferredWorkoutTypes;
    if (age) user.age = age;
    if (weight) user.weight = weight;
    if (height) user.height = height;

    user.onboardingCompleted = true;
    await user.save();

    const updatedUser = await User.findById(user._id).select('-password');
    return res.status(200).json({ success: true, message: 'Onboarding completed successfully.', data: updatedUser });
  } catch (error) {
    console.error('CompleteOnboarding error:', error);
    return res.status(500).json({ success: false, message: 'Server error during onboarding.', error: error.message });
  }
};

/**
 * @desc    Get user workouts
 * @route   GET /api/user/workouts
 * @access  Private
 */
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id }).sort({ date: -1 });
    return res.status(200).json({ success: true, count: workouts.length, data: workouts });
  } catch (error) {
    console.error('GetWorkouts error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Save/Log a workout
 * @route   POST /api/user/workouts
 * @access  Private
 */
const saveWorkout = async (req, res) => {
  try {
    const workout = await Workout.create({
      ...req.body,
      user: req.user._id,
    });
    return res.status(201).json({ success: true, message: 'Workout saved successfully.', data: workout });
  } catch (error) {
    console.error('SaveWorkout error:', error);
    return res.status(500).json({ success: false, message: 'Server error saving workout.', error: error.message });
  }
};

/**
 * @desc    Delete a workout
 * @route   DELETE /api/user/workouts/:id
 * @access  Private
 */
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!workout) {
      return res.status(404).json({ success: false, message: 'Workout not found.' });
    }
    return res.status(200).json({ success: true, message: 'Workout deleted successfully.' });
  } catch (error) {
    console.error('DeleteWorkout error:', error);
    return res.status(500).json({ success: false, message: 'Server error deleting workout.', error: error.message });
  }
};

/**
 * @desc    Get user memberships
 * @route   GET /api/user/memberships
 * @access  Private
 */
const getMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find({ user: req.user._id })
      .populate('gym', 'name address city images rating')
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
    const notifications = await Notification.find({ recipient: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: notifications.length, data: notifications });
  } catch (error) {
    console.error('GetNotifications error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Mark all user notifications as read
 * @route   PUT /api/user/notifications/read-all
 * @access  Private
 */
const markAllRead = async (req, res) => {
  try {
    await Notification.updateMany({ recipient: req.user._id, read: false }, { read: true });
    return res.status(200).json({ success: true, message: 'All notifications marked as read.' });
  } catch (error) {
    console.error('MarkAllRead error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get user progress tracker photos
 * @route   GET /api/user/progress-photos
 * @access  Private
 */
const getProgressPhotos = async (req, res) => {
  try {
    const photos = await ProgressPhoto.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: photos.length, data: photos });
  } catch (error) {
    console.error('GetProgressPhotos error:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching progress photos.', error: error.message });
  }
};

/**
 * @desc    Upload user progress tracker photo
 * @route   POST /api/user/progress-photos
 * @access  Private
 */
const uploadProgressPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please select an image file to upload.' });
    }

    const uploadResult = await uploadImage(req.file.buffer, 'liftlink/progress');
    const photoUrl = uploadResult.url;

    const date = new Date();
    const monthName = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    const month = `${monthName} ${year}`;

    const newPhoto = await ProgressPhoto.create({
      user: req.user._id,
      img: photoUrl,
      month: month,
    });

    return res.status(200).json({
      success: true,
      message: 'Progress photo uploaded successfully.',
      data: newPhoto,
    });
  } catch (error) {
    console.error('UploadProgressPhoto error:', error);
    return res.status(500).json({ success: false, message: 'Failed to upload progress photo.', error: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadProfilePhoto,
  completeOnboarding,
  getWorkouts,
  saveWorkout,
  deleteWorkout,
  getMemberships,
  getNotifications,
  markAllRead,
  getProgressPhotos,
  uploadProgressPhoto,
};
