/**
 * @file adminService.js
 * @description Admin module API service.
 */
import api from './api';

export const adminService = {
  // Dashboard
  async getDashboard() {
    return api.get('/admin/dashboard');
  },
  async getStats() {
    return api.get('/admin/stats');
  },

  // Users
  async getUsers(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/users${query ? `?${query}` : ''}`);
  },
  async getUserById(id) {
    return api.get(`/admin/users/${id}`);
  },
  async createUser(data) {
    return api.post('/admin/users', data);
  },
  async updateUserStatus(id, isActive) {
    return api.put(`/admin/users/${id}/status`, { isActive });
  },
  async deleteUser(id) {
    return api.delete(`/admin/users/${id}`);
  },

  // Gym Owners
  async getGymOwners(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/gym-owners${query ? `?${query}` : ''}`);
  },
  async createGymOwner(data) {
    return api.post('/admin/gym-owners', data);
  },
  async updateGymOwnerStatus(id, statusData) {
    const payload = typeof statusData === 'object' 
      ? statusData 
      : { 
          accountStatus: statusData === 'Approved' ? 'approved' : statusData === 'Suspended' ? 'suspended' : statusData === 'Rejected' ? 'rejected' : 'pending',
          isActive: statusData === 'Approved' 
        };
    return api.put(`/admin/gym-owners/${id}/status`, payload);
  },

  // Gyms
  async getGyms(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/gyms${query ? `?${query}` : ''}`);
  },
  async updateGymStatus(id, status, adminNote = '') {
    return api.put(`/admin/gyms/${id}/status`, { status, adminNote });
  },
  async deleteGym(id) {
    return api.delete(`/admin/gyms/${id}`);
  },

  // Trainers
  async getTrainers(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/trainers${query ? `?${query}` : ''}`);
  },
  async updateTrainerStatus(id, status, adminNote = '') {
    return api.put(`/admin/trainers/${id}/status`, { status, adminNote });
  },

  // Reports
  async getReports(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/admin/reports${query ? `?${query}` : ''}`);
  },
  async updateReport(id, status, adminNote = '') {
    return api.put(`/admin/reports/${id}`, { status, adminNote });
  },

  // Analytics
  async getAnalytics() {
    return api.get('/admin/analytics');
  },
};

export default adminService;
