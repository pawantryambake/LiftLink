/**
 * @file adminController.js
 * @description Controller actions managing admin center checks and system audits.
 */

const getAdminDashboard = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Admin Dashboard Data Fetched Successfully',
      data: {
        totalUsers: 1250,
        totalGyms: 48,
        totalTrainers: 120,
        systemHealth: 'Optimal',
      },
    });
  } catch (error) {
    next(error);
  }
};

const getSystemStats = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: { activeSessions: 342, cpuUsage: '14%' },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminDashboard,
  getSystemStats,
};
