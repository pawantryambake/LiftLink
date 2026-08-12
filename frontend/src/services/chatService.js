/**
 * @file chatService.js
 * @description Frontend API service for Chat & Socket.io messaging.
 */

import { api } from './api';

export const chatService = {
  async getConversations() {
    return api.get('/chat/conversations');
  },

  async getMessages(conversationId) {
    return api.get(`/chat/conversations/${conversationId}/messages`);
  },

  async sendMessage(messageData) {
    return api.post('/chat/messages', messageData);
  },

  async startConversation(recipientId) {
    return api.post('/chat/start', { recipientId });
  },

  async markAsRead(conversationId) {
    return api.put(`/chat/conversations/${conversationId}/read`);
  }
};

export default chatService;
