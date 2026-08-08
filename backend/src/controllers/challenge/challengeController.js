/**
 * @file challengeController.js
 * @description Controller actions for fitness challenges.
 */

const getChallenges = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Challenges Fetched Successfully',
      data: [],
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getChallenges,
};
