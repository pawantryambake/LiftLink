import api from './api';

/**
 * Gym Owner Module Service
 * Dedicated service layer for feature/gym-owner-module branch development.
 */
export const gymOwnerService = {
  async getGymProfile(gymId) {
    return api.get(`/gym-owner/gym/${gymId}`);
  },

  async updateGymProfile(gymId, gymData) {
    return api.put(`/gym-owner/gym/${gymId}`, gymData);
  },

  async getMembershipPlans(gymId) {
    return api.get(`/gym-owner/memberships?gymId=${gymId}`);
  },

  async getAnalytics(gymId, timeRange = '30d') {
    return api.get(`/gym-owner/analytics?gymId=${gymId}&range=${timeRange}`);
  },

  async getMembers(gymId) {
    return api.get(`/gym-owner/members?gymId=${gymId}`);
  },
};

export default gymOwnerService;
