/**
 * @file authService.js
 * @description Auth API service wrapper.
 */
import api from './api';

export const authService = {
  async login(credentials) {
    return api.post('/auth/login', credentials);
  },
  async register(userData) {
    return api.post('/auth/register', userData);
  },
  async logout() {
    return api.post('/auth/logout');
  },
  async getCurrentUser() {
    return api.get('/auth/me');
  },
  async forgotPassword(email) {
    return api.post('/auth/forgot-password', { email });
  },
  async resetPassword(token, password) {
    return api.post('/auth/reset-password', { token, password });
  },
};

export default authService;
