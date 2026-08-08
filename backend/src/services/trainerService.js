/**
 * @file trainerService.js
 * @description Trainer module service business logic.
 */

class TrainerService {
  static async getTrainerSchedule(trainerId) {
    return { trainerId, slots: [] };
  }
}

module.exports = TrainerService;
