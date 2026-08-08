import api from './api';

/**
 * User Module Service
 * Dedicated service layer for feature/user-module branch development.
 */
export const userService = {
  async getProfile(userId) {
    return api.get(`/user/profile/${userId}`);
  },

  async updateProfile(userId, profileData) {
    return api.put(`/user/profile/${userId}`, profileData);
  },

  async getWorkouts(userId) {
    return api.get(`/user/workouts?userId=${userId}`);
  },

  async getPartners(filters = {}) {
    const query = new URLSearchParams(filters).toString();
    return api.get(`/user/partners?${query}`);
  },

  async searchGyms(query = '') {
    return api.get(`/user/gyms?search=${encodeURIComponent(query)}`);
  },
};

export default userService;
