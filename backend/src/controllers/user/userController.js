/**
 * @file userController.js
 * @description User module controller.
 */

const getUserProfile = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'User Profile Fetched Successfully',
      data: {
        id: req.user ? req.user.id : 'demo-user-id',
        name: 'Alex Johnson',
        email: 'alex@example.com',
        role: 'user',
        membership: 'Premium',
      },
    });
  } catch (error) {
    next(error);
  }
};

const updateUserProfile = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'User Profile Updated Successfully',
      data: req.body,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
};
