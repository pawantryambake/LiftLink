import api from './api';

/**
 * Shared Auth Service for user, gym owner, and admin authentication workflows.
 */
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
};

export default authService;
