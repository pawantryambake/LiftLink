import api from './api';

/**
 * Admin Module Service
 * Dedicated service layer for feature/admin-module branch development.
 */
export const adminService = {
  async getDashboardStats() {
    return api.get('/admin/stats');
  },

  async getUsers(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/users?${query}`);
  },

  async getGyms(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/gyms?${query}`);
  },

  async getReports() {
    return api.get('/admin/reports');
  },

  async updateSystemSettings(settings) {
    return api.put('/admin/settings', settings);
  },
};

export default adminService;
