/**
 * @file gymOwnerService.js
 * @description Gym Owner module API service.
 */
import api from './api';

export const gymOwnerService = {
  // Gym profile
  async getMyGym() {
    return api.get('/owner/gym');
  },
  async createGym(data) {
    return api.post('/owner/gym', data);
  },
  async updateGym(data) {
    return api.put('/owner/gym', data);
  },

  // Members
  async getMembers(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/owner/members${query ? `?${query}` : ''}`);
  },
  async addMember(data) {
    return api.post('/owner/members', data);
  },
  async updateMember(id, data) {
    return api.put(`/owner/members/${id}`, data);
  },

  // Attendance
  async getAttendance(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/owner/attendance${query ? `?${query}` : ''}`);
  },
  async checkIn(data) {
    return api.post('/owner/attendance/checkin', data);
  },
  async checkOut(id) {
    return api.put(`/owner/attendance/${id}/checkout`, {});
  },

  // Products
  async getProducts(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/owner/products${query ? `?${query}` : ''}`);
  },
  async createProduct(data) {
    return api.post('/owner/products', data);
  },
  async updateProduct(id, data) {
    return api.put(`/owner/products/${id}`, data);
  },
  async deleteProduct(id) {
    return api.delete(`/owner/products/${id}`);
  },

  // Reviews
  async getReviews() {
    return api.get('/owner/reviews');
  },
  async replyToReview(id, reply) {
    return api.post(`/owner/reviews/${id}/reply`, { reply });
  },

  // Analytics
  async getAnalytics() {
    return api.get('/owner/analytics');
  },
};

export default gymOwnerService;
