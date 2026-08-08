/**
 * @file adminService.js
 * @description Admin module service business logic.
 */

class AdminService {
  static async getSystemMetrics() {
    return { uptime: process.uptime(), memory: process.memoryUsage() };
  }
}

module.exports = AdminService;
