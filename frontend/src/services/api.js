/**
 * Shared API client utility for LiftLink frontend.
 * Provides configured fetch wrappers for API operations across all modules.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const api = {
  async get(endpoint, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });
    return response.json();
  },

  async post(endpoint, data = {}, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async put(endpoint, data = {}, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async delete(endpoint, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });
    return response.json();
  },
};

export default api;
