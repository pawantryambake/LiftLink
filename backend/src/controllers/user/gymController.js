const User = require('../../models/User');

/**
 * @desc    Book a gym membership for the authenticated user
 * @route   POST /book-membership
 * @access  Private
 */
const bookMembership = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { gymId } = req.body;

    if (!gymId) {
      return res.status(400).json({
        success: false,
        message: 'gymId is required'
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if membership is already booked to prevent duplicates
    const alreadyBooked = user.bookedMemberships.some(
      (id) => id.toString() === gymId.toString()
    );

    if (alreadyBooked) {
      return res.status(400).json({
        success: false,
        message: 'Membership for this gym is already booked'
      });
    }

    user.bookedMemberships.push(gymId);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Gym membership booked successfully',
      bookedMemberships: user.bookedMemberships
    });
  } catch (error) {
    console.error('Error in bookMembership:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while booking gym membership',
      error: error.message
    });
  }
};

module.exports = {
  bookMembership
};
