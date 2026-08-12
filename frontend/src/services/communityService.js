/**
 * @file communityService.js
 * @description Frontend API service for Community Feed.
 */

import { api } from './api';

export const communityService = {
  async getPosts() {
    return api.get('/community/posts');
  },

  async createPost(postData) {
    return api.post('/community/posts', postData);
  },

  async updatePost(id, postData) {
    return api.put(`/community/posts/${id}`, postData);
  },

  async deletePost(id) {
    return api.delete(`/community/posts/${id}`);
  },

  async likePost(id) {
    return api.post(`/community/posts/${id}/like`);
  },

  async addComment(id, text) {
    return api.post(`/community/posts/${id}/comments`, { text });
  }
};

export default communityService;
