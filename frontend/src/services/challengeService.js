/**
 * @file challengeService.js
 * @description Frontend API service for Fitness Challenges.
 */

import { api } from './api';

export const challengeService = {
  async getChallenges(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/challenges${query ? `?${query}` : ''}`);
  },

  async getChallengeById(id) {
    return api.get(`/challenges/${id}`);
  },

  async joinChallenge(id) {
    return api.post(`/challenges/${id}/join`);
  },

  async leaveChallenge(id) {
    return api.delete(`/challenges/${id}/leave`);
  },

  async getUserChallenges() {
    return api.get('/user/challenges');
  },

  async updateProgress(id, progress) {
    return api.put(`/user/challenges/${id}/progress`, { progress });
  }
};

export default challengeService;
