/**
 * @file socket.js
 * @description Real-time WebSocket event handler for Chat via Socket.io.
 */

const { Server } = require('socket.io');
const Message = require('../models/Message');
const Conversation = require('../models/Conversation');

const defaultAllowedOrigins = [
  'https://liftlink-snowy.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
];

const getAllowedOrigins = () => {
  const origins = [...defaultAllowedOrigins];
  if (process.env.CLIENT_URL) {
    process.env.CLIENT_URL.split(',').forEach((url) => {
      const clean = url.trim().replace(/\/+$/, '');
      if (clean && !origins.includes(clean)) {
        origins.push(clean);
      }
    });
  }
  return origins;
};

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: getAllowedOrigins(),
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  io.on('connection', (socket) => {
    console.log(`⚡ Socket connected: ${socket.id}`);

    // Join a conversation room
    socket.on('join_conversation', (conversationId) => {
      socket.join(`conv_${conversationId}`);
    });

    // Leave conversation room
    socket.on('leave_conversation', (conversationId) => {
      socket.leave(`conv_${conversationId}`);
    });

    // Real-time message sending
    socket.on('send_message', async (data) => {
      try {
        const { conversationId, senderId, receiverId, content, messageType, invitation } = data;

        if (!conversationId || !senderId || !content) return;

        const message = await Message.create({
          conversation: conversationId,
          sender: senderId,
          receiver: receiverId,
          content: content.trim(),
          messageType: messageType || 'text',
          invitation: invitation || {}
        });

        await Conversation.findByIdAndUpdate(conversationId, {
          lastMessage: message._id
        });

        await message.populate('sender', 'name avatar');

        // Broadcast to all users in the conversation room
        io.to(`conv_${conversationId}`).emit('receive_message', message);
      } catch (err) {
        console.error('Socket send_message error:', err);
      }
    });

    // Typing indicators
    socket.on('typing', ({ conversationId, userId, isTyping }) => {
      socket.to(`conv_${conversationId}`).emit('user_typing', { userId, isTyping });
    });

    // Read receipt
    socket.on('mark_read', async ({ conversationId, userId }) => {
      try {
        await Message.updateMany(
          { conversation: conversationId, sender: { $ne: userId }, isRead: false },
          { isRead: true }
        );
        socket.to(`conv_${conversationId}`).emit('messages_read', { conversationId });
      } catch (err) {
        console.error('Socket mark_read error:', err);
      }
    });

    socket.on('disconnect', () => {
      // socket disconnected
    });
  });

  return io;
};

const getIo = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};

module.exports = { initSocket, getIo };
