/**
 * @file gymOwnerService.js
 * @description Gym Owner module service business logic.
 */

class GymOwnerService {
  static async calculateGymRevenue(gymId) {
    return { gymId, revenue: 0 };
  }
}

module.exports = GymOwnerService;
