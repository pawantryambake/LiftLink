/**
 * @file api.js
 * @description Configured API client for LiftLink frontend.
 * Auto-attaches JWT Bearer token to every request.
 * Handles 401 responses by clearing auth state.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const getToken = () => localStorage.getItem('liftlink_token');

const buildHeaders = (extra = {}) => {
  const headers = { 'Content-Type': 'application/json', ...extra };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (response.status === 401) {
    // Token expired or invalid — clear auth
    localStorage.removeItem('liftlink_token');
    localStorage.removeItem('liftlink_user');
    window.dispatchEvent(new Event('liftlink-unauthorized'));
  }
  return data;
};

export const api = {
  async get(endpoint, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: buildHeaders(headers),
    });
    return handleResponse(response);
  },

  async post(endpoint, data = {}, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: buildHeaders(headers),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async put(endpoint, data = {}, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: buildHeaders(headers),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async patch(endpoint, data = {}, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: buildHeaders(headers),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async delete(endpoint, headers = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: buildHeaders(headers),
    });
    return handleResponse(response);
  },
};

export default api;
