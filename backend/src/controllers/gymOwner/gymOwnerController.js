/**
 * @file gymOwnerController.js
 * @description Controller actions managing gym profiles, memberships, and analytics.
 */

const getGymDashboard = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Gym Owner Dashboard Data Fetched Successfully',
      data: {
        gymName: 'Titan Fitness Club',
        activeMembers: 320,
        monthlyRevenue: 15400,
        occupancyRate: '78%',
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGymDashboard,
};
