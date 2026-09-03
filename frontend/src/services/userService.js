/**
 * @file userService.js
 * @description User module API service — profile, workouts, memberships, notifications.
 */
import api, { buildUrl } from './api';

export const userService = {
  // Profile
  async getProfile() {
    return api.get('/user/profile');
  },
  async updateProfile(data) {
    return api.put('/user/profile', data);
  },
  async completeOnboarding(data) {
    return api.post('/user/onboarding', data);
  },

  // Progress Photos
  async getProgressPhotos() {
    return api.get('/user/progress-photos');
  },
  async uploadProgressPhoto(file) {
    const formData = new FormData();
    formData.append('photo', file);
    const token = localStorage.getItem('liftlink_token');
    const response = await fetch(buildUrl('/user/progress-photos'), {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    return response.json();
  },

  // Workouts
  async getWorkouts(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/user/workouts${query ? `?${query}` : ''}`);
  },
  async saveWorkout(workoutData) {
    return api.post('/user/workouts', workoutData);
  },
  async deleteWorkout(id) {
    return api.delete(`/user/workouts/${id}`);
  },

  // Memberships
  async getMemberships() {
    return api.get('/user/memberships');
  },

  // Notifications
  async getNotifications() {
    return api.get('/user/notifications');
  },
  async markAllRead() {
    return api.put('/user/notifications/read-all', {});
  },

  // Gyms (public browse)
  async getGyms(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/gyms${query ? `?${query}` : ''}`);
  },
  async getGymById(id) {
    return api.get(`/gyms/${id}`);
  },
  async joinGym(gymId, planData) {
    return api.post(`/gyms/${gymId}/join`, planData);
  },
  async reviewGym(gymId, reviewData) {
    return api.post(`/gyms/${gymId}/reviews`, reviewData);
  },

  // Trainers (public browse)
  async getTrainers(params = {}) {
    const query = new URLSearchParams(params).toString();
    return api.get(`/trainers${query ? `?${query}` : ''}`);
  },
  async getTrainerById(id) {
    return api.get(`/trainers/${id}`);
  },
};

export default userService;
