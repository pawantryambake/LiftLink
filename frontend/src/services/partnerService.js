/**
 * @file partnerService.js
 * @description Frontend API service for AI Partner Matching and requests.
 */

import { api } from './api';

export const partnerService = {
  async getPartnerMatches(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/partners${query ? `?${query}` : ''}`);
  },

  async getPartnerProfile(id) {
    return api.get(`/partners/${id}`);
  },

  async updatePartnerPreferences(data) {
    return api.put('/user/partner-profile', data);
  },

  async sendMatchRequest(id, note = '') {
    return api.post(`/partners/${id}/request`, { note });
  },

  async respondToRequest(requestId, status) {
    return api.put(`/partners/requests/${requestId}`, { status });
  },

  async getUserPartners() {
    return api.get('/user/partners');
  }
};

export default partnerService;
