/**
 * @file NotificationService.js
 * @description Push and in-app notification dispatch service.
 */

class NotificationService {
  static async sendNotification(userId, message) {
    return { success: true, userId, message };
  }
}

module.exports = NotificationService;
