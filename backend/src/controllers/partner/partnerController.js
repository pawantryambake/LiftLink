/**
 * @file partnerController.js
 * @description Controller actions for AI partner matching, requests, and profiles.
 */

const User = require('../../models/User');
const PartnerMatch = require('../../models/PartnerMatch');

/**
 * Deterministic partner matching score calculator (0 - 100%)
 */
const calculateMatchScore = (user1, user2) => {
  let score = 50; // base score

  // 1. Fitness Level match (+20)
  if (user1.fitnessLevel && user2.fitnessLevel && user1.fitnessLevel === user2.fitnessLevel) {
    score += 20;
  } else if (user1.fitnessLevel && user2.fitnessLevel) {
    score += 10;
  }

  // 2. Fitness Goals overlap (+20)
  const goals1 = user1.fitnessGoals || [];
  const goals2 = user2.fitnessGoals || [];
  const sharedGoals = goals1.filter(g => goals2.includes(g));
  if (sharedGoals.length > 0) {
    score += Math.min(20, sharedGoals.length * 10);
  }

  // 3. Location match (+10)
  const city1 = user1.location?.city || '';
  const city2 = user2.location?.city || '';
  if (city1 && city2 && city1.toLowerCase() === city2.toLowerCase()) {
    score += 10;
  }

  return Math.min(99, Math.max(65, score));
};

/**
 * @desc    Get recommended partner matches for logged-in user
 * @route   GET /api/partners
 * @access  Private
 */
const getPartnerMatches = async (req, res) => {
  try {
    const userId = req.user._id;
    const currentUser = await User.findById(userId);

    const { goal, distance, time, gender } = req.query;

    // Get existing requests to tag status and ensure partners with active requests are included
    const existingMatches = await PartnerMatch.find({
      $or: [{ requester: userId }, { recipient: userId }]
    });

    const matchesMap = new Map();
    existingMatches.forEach(m => {
      const isRequester = m.requester.toString() === userId.toString();
      const otherId = isRequester
        ? m.recipient.toString()
        : m.requester.toString();
      matchesMap.set(otherId, {
        status: m.status,
        matchId: m._id,
        direction: isRequester ? 'outgoing' : 'incoming'
      });
    });

    // Find other users with role = 'user'
    const potentialUsers = await User.find({
      _id: { $ne: userId },
      role: 'user',
      isActive: true
    }).select('-password').sort({ createdAt: -1 });

    // Include partners with active request records first, then add top recommendations
    const activePartnerUsers = potentialUsers.filter(u => matchesMap.has(u._id.toString()));
    const otherUsers = potentialUsers.filter(u => !matchesMap.has(u._id.toString())).slice(0, 25);
    const combinedUsers = [...activePartnerUsers, ...otherUsers];

    const results = combinedUsers.map(otherUser => {
      const matchScore = calculateMatchScore(currentUser, otherUser);
      const existing = matchesMap.get(otherUser._id.toString());
      return {
        _id: otherUser._id,
        name: otherUser.name,
        email: otherUser.email,
        avatar: otherUser.avatar,
        bio: otherUser.bio,
        fitnessLevel: otherUser.fitnessLevel || 'intermediate',
        fitnessGoals: otherUser.fitnessGoals || ['Muscle Gain', 'Strength'],
        preferredWorkoutTypes: otherUser.preferredWorkoutTypes || ['strength'],
        location: otherUser.location || { city: 'New Delhi', state: '' },
        age: otherUser.age || 24,
        matchScore,
        requestStatus: existing ? existing.status : 'none',
        requestDirection: existing ? existing.direction : null,
        matchId: existing ? existing.matchId : null
      };
    });

    // Sort active request matches first, then highest match score
    results.sort((a, b) => {
      if (a.requestStatus !== 'none' && b.requestStatus === 'none') return -1;
      if (a.requestStatus === 'none' && b.requestStatus !== 'none') return 1;
      return b.matchScore - a.matchScore;
    });

    return res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('getPartnerMatches error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get detailed profile of a potential partner
 * @route   GET /api/partners/:id
 * @access  Private
 */
const getPartnerProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const partner = await User.findById(id).select('-password').populate('gym', 'name city rating');

    if (!partner) {
      return res.status(404).json({ success: false, message: 'Partner profile not found.' });
    }

    const matchScore = calculateMatchScore(req.user, partner);

    // Check request status
    const existingMatch = await PartnerMatch.findOne({
      $or: [
        { requester: req.user._id, recipient: id },
        { requester: id, recipient: req.user._id }
      ]
    });

    const isRequester = existingMatch && existingMatch.requester.toString() === req.user._id.toString();

    return res.status(200).json({
      success: true,
      data: {
        ...partner.toObject(),
        matchScore,
        requestStatus: existingMatch ? existingMatch.status : 'none',
        requestDirection: existingMatch ? (isRequester ? 'outgoing' : 'incoming') : null,
        matchId: existingMatch ? existingMatch._id : null
      }
    });
  } catch (error) {
    console.error('getPartnerProfile error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Update partner preferences in user profile
 * @route   PUT /api/user/partner-profile
 * @access  Private
 */
const updatePartnerPreferences = async (req, res) => {
  try {
    const { fitnessLevel, fitnessGoals, preferredWorkoutTypes, location, bio } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (fitnessLevel) user.fitnessLevel = fitnessLevel;
    if (fitnessGoals) user.fitnessGoals = fitnessGoals;
    if (preferredWorkoutTypes) user.preferredWorkoutTypes = preferredWorkoutTypes;
    if (bio !== undefined) user.bio = bio;
    if (location) {
      if (typeof location === 'string') user.location = { city: location, state: '' };
      else if (typeof location === 'object') user.location = location;
    }

    await user.save();
    return res.status(200).json({ success: true, message: 'Partner preferences updated.', data: user });
  } catch (error) {
    console.error('updatePartnerPreferences error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Send partner request to a user
 * @route   POST /api/partners/:id/request
 * @access  Private
 */
const sendMatchRequest = async (req, res) => {
  try {
    const recipientId = req.params.id;
    const requesterId = req.user._id;

    if (recipientId === requesterId.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot send partner request to yourself.' });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({ success: false, message: 'Recipient user not found.' });
    }

    let match = await PartnerMatch.findOne({
      $or: [
        { requester: requesterId, recipient: recipientId },
        { requester: recipientId, recipient: requesterId }
      ]
    });

    if (match) {
      return res.status(400).json({ success: false, message: `Request already exists with status: ${match.status}` });
    }

    const score = calculateMatchScore(req.user, recipient);

    match = await PartnerMatch.create({
      requester: requesterId,
      recipient: recipientId,
      status: 'pending',
      note: req.body.note || '',
      matchScore: score
    });

    await match.populate('recipient', 'name email avatar');

    return res.status(201).json({
      success: true,
      message: `Partner request sent to ${recipient.name}.`,
      data: match
    });
  } catch (error) {
    console.error('sendMatchRequest error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Accept or reject partner request
 * @route   PUT /api/partners/requests/:id
 * @access  Private
 */
const respondToRequest = async (req, res) => {
  try {
    const { id: requestId } = req.params;
    const { status } = req.body; // 'accepted', 'rejected', or 'cancelled'

    if (!['accepted', 'rejected', 'cancelled'].includes(status)) {
      return res.status(400).json({ success: false, message: "Status must be 'accepted', 'rejected', or 'cancelled'." });
    }

    const match = await PartnerMatch.findById(requestId);
    if (!match) {
      return res.status(404).json({ success: false, message: 'Partner request not found.' });
    }

    if (match.recipient.toString() !== req.user._id.toString() && match.requester.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized for this request.' });
    }

    if (status === 'cancelled') {
      await PartnerMatch.findByIdAndDelete(requestId);
      return res.status(200).json({
        success: true,
        message: 'Partner request cancelled.',
        data: null
      });
    }

    match.status = status;
    await match.save();

    return res.status(200).json({
      success: true,
      message: `Partner request ${status}.`,
      data: match
    });
  } catch (error) {
    console.error('respondToRequest error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get user's partner connections (requests sent, received, accepted)
 * @route   GET /api/user/partners
 * @access  Private
 */
const getUserPartners = async (req, res) => {
  try {
    const userId = req.user._id;

    const matches = await PartnerMatch.find({
      $or: [{ requester: userId }, { recipient: userId }]
    })
      .populate('requester', 'name email avatar role location fitnessLevel')
      .populate('recipient', 'name email avatar role location fitnessLevel')
      .sort({ updatedAt: -1 });

    const connections = matches.map(m => {
      const isRequester = m.requester._id.toString() === userId.toString();
      const partner = isRequester ? m.recipient : m.requester;
      return {
        _id: m._id,
        partner,
        status: m.status,
        direction: isRequester ? 'outgoing' : 'incoming',
        matchScore: m.matchScore,
        createdAt: m.createdAt,
        updatedAt: m.updatedAt
      };
    });

    return res.status(200).json({
      success: true,
      count: connections.length,
      data: connections
    });
  } catch (error) {
    console.error('getUserPartners error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

module.exports = {
  getPartnerMatches,
  getPartnerProfile,
  updatePartnerPreferences,
  sendMatchRequest,
  respondToRequest,
  getUserPartners
};
