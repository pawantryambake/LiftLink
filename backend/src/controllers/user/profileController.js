const User = require('../../models/User');

/**
 * @desc    Get current user profile
 * @route   GET /profile
 * @access  Private
 */
const getProfile = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error in getProfile:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching profile',
      error: error.message
    });
  }
};

/**
 * @desc    Update current user profile
 * @route   PUT /profile
 * @access  Private
 */
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { name, profileDetails } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (name !== undefined) {
      user.name = name;
    }

    if (profileDetails) {
      if (!user.profileDetails) {
        user.profileDetails = {};
      }
      if (profileDetails.age !== undefined) user.profileDetails.age = profileDetails.age;
      if (profileDetails.weight !== undefined) user.profileDetails.weight = profileDetails.weight;
      if (profileDetails.height !== undefined) user.profileDetails.height = profileDetails.height;
    }

    const updatedUser = await user.save();

    const userResponse = updatedUser.toObject();
    delete userResponse.password;

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: userResponse
    });
  } catch (error) {
    console.error('Error in updateProfile:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while updating profile',
      error: error.message
    });
  }
};

/**
 * @desc    Get user workout history
 * @route   GET /workouts
 * @access  Private
 */
const getWorkoutHistory = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const user = await User.findById(userId).select('workoutHistory');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      count: user.workoutHistory ? user.workoutHistory.length : 0,
      data: user.workoutHistory || []
    });
  } catch (error) {
    console.error('Error in getWorkoutHistory:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching workout history',
      error: error.message
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getWorkoutHistory
};
