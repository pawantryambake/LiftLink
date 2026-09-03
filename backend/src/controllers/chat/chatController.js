const Conversation = require('../../models/Conversation');
const Message = require('../../models/Message');
const User = require('../../models/User');
const PartnerMatch = require('../../models/PartnerMatch');

/**
 * Helper to check if two users are allowed to chat.
 * Connected partners (status = 'accepted') or special accounts (Aryan Kumar, trainers, admins) can chat.
 */
const canUsersChat = async (user1Id, user2Id) => {
  const user1 = await User.findById(user1Id);
  const user2 = await User.findById(user2Id);

  if (!user1 || !user2) return false;

  // Allow special accounts (Aryan Kumar demo user, gym owners, admins)
  if (
    user1.email === 'aryan@liftlink.com' ||
    user2.email === 'aryan@liftlink.com' ||
    user1.role !== 'user' ||
    user2.role !== 'user'
  ) {
    return true;
  }

  // Regular user-to-user partner chat requires an accepted PartnerMatch
  const match = await PartnerMatch.findOne({
    $or: [
      { requester: user1Id, recipient: user2Id },
      { requester: user2Id, recipient: user1Id }
    ],
    status: 'accepted'
  });

  return !!match;
};

/**
 * @desc    Get all conversations for the logged in user
 * @route   GET /api/chat/conversations
 * @access  Private
 */
const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;

    let conversations = await Conversation.find({ participants: userId })
      .populate('participants', 'name email avatar role fitnessGoals location')
      .populate({
        path: 'lastMessage',
        populate: { path: 'sender', select: 'name avatar' }
      })
      .sort({ updatedAt: -1 });

    // Calculate unread count for each conversation
    const result = await Promise.all(
      conversations.map(async (conv) => {
        const unreadCount = await Message.countDocuments({
          conversation: conv._id,
          sender: { $ne: userId },
          isRead: false
        });
        const partner = conv.participants.find(p => p._id.toString() !== userId.toString()) || conv.participants[0];
        return {
          _id: conv._id,
          participants: conv.participants,
          partner,
          lastMessage: conv.lastMessage,
          unreadCount,
          updatedAt: conv.updatedAt
        };
      })
    );

    return res.status(200).json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (error) {
    console.error('getConversations error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get messages for a specific conversation
 * @route   GET /api/chat/conversations/:id/messages
 * @access  Private
 */
const getMessages = async (req, res) => {
  try {
    const { id: conversationId } = req.params;
    const userId = req.user._id;

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return res.status(404).json({ success: false, message: 'Conversation not found.' });
    }

    if (!conversation.participants.some(p => p.toString() === userId.toString())) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this conversation.' });
    }

    const messages = await Message.find({ conversation: conversationId })
      .populate('sender', 'name avatar')
      .sort({ createdAt: 1 });

    // Automatically mark unread messages as read
    await Message.updateMany(
      { conversation: conversationId, sender: { $ne: userId }, isRead: false },
      { isRead: true }
    );

    return res.status(200).json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    console.error('getMessages error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Send a message (REST fallback / persistent store)
 * @route   POST /api/chat/messages
 * @access  Private
 */
const sendMessage = async (req, res) => {
  try {
    const { conversationId, recipientId, content, message: bodyMessage, messageType, invitation } = req.body;
    const senderId = req.user._id;

    const messageText = content || bodyMessage;

    if (!messageText || !messageText.trim()) {
      return res.status(400).json({ success: false, message: 'Message content is required.' });
    }

    let conversation;
    if (conversationId) {
      conversation = await Conversation.findById(conversationId);
    }

    if (!conversation) {
      let targetRecipientId = recipientId;
      if (targetRecipientId) {
        conversation = await Conversation.findOne({
          participants: { $all: [senderId, targetRecipientId] }
        });
        if (!conversation) {
          const isAllowed = await canUsersChat(senderId, targetRecipientId);
          if (!isAllowed) {
            return res.status(403).json({
              success: false,
              message: 'You must be connected partners to start a private chat.'
            });
          }

          conversation = await Conversation.create({
            participants: [senderId, targetRecipientId]
          });
        }
      }
    }

    if (!conversation) {
      return res.status(400).json({ success: false, message: 'Valid conversationId or recipientId required.' });
    }

    if (!conversation.participants.some(p => p.toString() === senderId.toString())) {
      return res.status(403).json({ success: false, message: 'Not authorized for this conversation.' });
    }

    const receiverId = conversation.participants.find(p => p.toString() !== senderId.toString()) || senderId;

    // Verify connection permissions if both users are regular users
    const isAllowed = await canUsersChat(senderId, receiverId);
    if (!isAllowed) {
      return res.status(403).json({
        success: false,
        message: 'You must be connected partners to send messages.'
      });
    }

    const createdMsg = await Message.create({
      conversation: conversation._id,
      sender: senderId,
      receiver: receiverId,
      content: messageText.trim(),
      messageType: messageType || 'text',
      invitation: invitation || {}
    });

    conversation.lastMessage = createdMsg._id;
    await conversation.save();

    await createdMsg.populate('sender', 'name avatar');

    // Broadcast socket event if initialized
    try {
      const { getIo } = require('../../socket/socket');
      const io = getIo();
      if (io) {
        io.to(`conv_${conversation._id}`).emit('receive_message', createdMsg);
      }
    } catch (e) {
      // Socket not running or optional
    }

    return res.status(201).json({
      success: true,
      message: 'Message sent.',
      data: createdMsg
    });
  } catch (error) {
    console.error('sendMessage error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Start or get conversation with another user
 * @route   POST /api/chat/start
 * @access  Private
 */
const startConversation = async (req, res) => {
  try {
    const { recipientId, partnerId } = req.body;
    const targetRecipientId = recipientId || partnerId;
    const senderId = req.user._id;

    if (!targetRecipientId) {
      return res.status(400).json({ success: false, message: 'Recipient ID is required.' });
    }

    const recipient = await User.findById(targetRecipientId);
    if (!recipient) {
      return res.status(404).json({ success: false, message: 'Recipient user not found.' });
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, targetRecipientId] }
    }).populate('participants', 'name email avatar role fitnessGoals location');

    if (!conversation) {
      const isAllowed = await canUsersChat(senderId, targetRecipientId);
      if (!isAllowed) {
        return res.status(403).json({
          success: false,
          message: 'You must be connected partners to start a private chat.'
        });
      }

      conversation = await Conversation.create({
        participants: [senderId, targetRecipientId]
      });
      conversation = await Conversation.findById(conversation._id)
        .populate('participants', 'name email avatar role fitnessGoals location');
    }

    return res.status(200).json({
      success: true,
      data: conversation
    });
  } catch (error) {
    console.error('startConversation error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Mark conversation messages as read
 * @route   PUT /api/chat/conversations/:id/read
 * @access  Private
 */
const markAsRead = async (req, res) => {
  try {
    const { id: conversationId } = req.params;
    const userId = req.user._id;

    await Message.updateMany(
      { conversation: conversationId, sender: { $ne: userId }, isRead: false },
      { isRead: true }
    );

    return res.status(200).json({ success: true, message: 'Messages marked as read.' });
  } catch (error) {
    console.error('markAsRead error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

module.exports = {
  getConversations,
  getMessages,
  sendMessage,
  startConversation,
  markAsRead
};
