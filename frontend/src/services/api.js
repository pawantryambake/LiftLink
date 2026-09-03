/**
 * @file api.js
 * @description Configured API client for LiftLink frontend.
 * Auto-attaches JWT Bearer token to every request.
 * Handles 401 responses by clearing auth state.
 */

const getBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL;
  if (envUrl) {
    const clean = envUrl.trim().replace(/\/+$/, '');
    return clean.endsWith('/api') ? clean : `${clean}/api`;
  }
  return import.meta.env.PROD 
    ? 'https://liftlink-backend.onrender.com/api' 
    : '/api';
};

export const BASE_URL = getBaseUrl();

/**
 * Builds a normalized API endpoint URL avoiding duplicate '/api' or double slashes.
 */
export const buildUrl = (endpoint = '') => {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (BASE_URL.endsWith('/api')) {
    if (cleanEndpoint.startsWith('/api/')) {
      return `${BASE_URL}${cleanEndpoint.slice(4)}`;
    }
    if (cleanEndpoint === '/api') {
      return BASE_URL;
    }
  }
  return `${BASE_URL}${cleanEndpoint}`;
};

const getToken = () => localStorage.getItem('liftlink_token');

const buildHeaders = (extra = {}) => {
  const headers = { 'Content-Type': 'application/json', ...extra };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
};

const handleResponse = async (response) => {
  let data;
  try {
    data = await response.json();
  } catch (err) {
    data = { success: false, message: response.statusText || 'Unexpected server response.' };
  }

  if (response.status === 401) {
    // Token expired or invalid — clear auth if a token was present
    const existingToken = getToken();
    if (existingToken) {
      localStorage.removeItem('liftlink_token');
      localStorage.removeItem('liftlink_user');
      window.dispatchEvent(new Event('liftlink-unauthorized'));
    }
  }
  return data;
};

export const api = {
  async get(endpoint, headers = {}) {
    const response = await fetch(buildUrl(endpoint), {
      method: 'GET',
      headers: buildHeaders(headers),
    });
    return handleResponse(response);
  },

  async post(endpoint, data = {}, headers = {}) {
    const response = await fetch(buildUrl(endpoint), {
      method: 'POST',
      headers: buildHeaders(headers),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async put(endpoint, data = {}, headers = {}) {
    const response = await fetch(buildUrl(endpoint), {
      method: 'PUT',
      headers: buildHeaders(headers),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async patch(endpoint, data = {}, headers = {}) {
    const response = await fetch(buildUrl(endpoint), {
      method: 'PATCH',
      headers: buildHeaders(headers),
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  async delete(endpoint, headers = {}) {
    const response = await fetch(buildUrl(endpoint), {
      method: 'DELETE',
      headers: buildHeaders(headers),
    });
    return handleResponse(response);
  },
};

export default api;
