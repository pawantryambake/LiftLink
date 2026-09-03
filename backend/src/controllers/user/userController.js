const User = require('../../models/User');

const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password').populate('gym', 'name city rating');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.status(200).json({
      success: true,
      message: 'User Profile Fetched Successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const updateUserProfile = async (req, res, next) => {
  try {
    const { name, bio, weight, height, fitnessLevel, fitnessGoals, preferredWorkoutTypes, location, age, gender, phone, gymName } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (name) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (weight !== undefined) user.weight = weight;
    if (height !== undefined) user.height = height;
    if (fitnessLevel) user.fitnessLevel = fitnessLevel;
    if (fitnessGoals) user.fitnessGoals = fitnessGoals;
    if (preferredWorkoutTypes) user.preferredWorkoutTypes = preferredWorkoutTypes;
    if (location) user.location = location;
    if (age !== undefined) user.age = age;
    if (gender) user.gender = gender;
    if (phone) user.phone = phone;
    if (gymName) user.gymName = gymName;

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'User Profile Updated Successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
};
