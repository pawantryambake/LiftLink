/**
 * @file chatController.js
 * @description Controller actions for user-to-user and partner messaging.
 */

const getMessages = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Messages Fetched Successfully',
      data: [],
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMessages,
};
