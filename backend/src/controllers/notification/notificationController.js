/**
 * @file notificationController.js
 * @description Controller actions for user notification dispatching.
 */

const getNotifications = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Notifications Fetched Successfully',
      data: [],
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotifications,
};
