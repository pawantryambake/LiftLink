/**
 * @file workoutController.js
 * @description Controller actions for workout logging and routine management.
 */

const getWorkouts = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Workouts Fetched Successfully',
      data: [],
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWorkouts,
};
