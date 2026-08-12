/**
 * @file challengeController.js
 * @description Controller actions for fitness challenges.
 */

const Challenge = require('../../models/Challenge');
const UserChallengeProgress = require('../../models/UserChallengeProgress');

// Sample initial challenges to seed if DB empty
const INITIAL_CHALLENGES = [
  {
    title: '30-Day Transformation Challenge',
    description: 'Complete 20 strength splits, track calories daily, and achieve your goal consistency targets.',
    category: 'transformation',
    difficulty: 'Hard',
    durationDays: 30,
    duration: '30 Days',
    reward: '🥇 Gold Champion Badge',
    target: '20 Strength workouts + daily logging',
    participantsCount: 3420,
    tag: 'featured',
    status: 'active',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: '10K Squat Community Event',
    description: 'A collaborative target for all Delhi NCR members to hit a collective squat split.',
    category: 'strength',
    difficulty: 'Medium',
    durationDays: 7,
    duration: '7 Days',
    reward: '🔥 Squat Master Badge',
    target: '1,000 Squat reps across 7 days',
    participantsCount: 850,
    tag: 'active',
    status: 'active',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'HIIT Cardio Interval Blitz',
    description: 'High intensity cardiovascular training splits. Burn maximum calories per session.',
    category: 'cardio',
    difficulty: 'Easy',
    durationDays: 14,
    duration: '14 Days',
    reward: '⚡ Cardio King Badge',
    target: '10 HIIT sessions',
    participantsCount: 1200,
    tag: 'active',
    status: 'active',
    img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=600&q=80'
  }
];

/**
 * Seed initial challenges if empty
 */
const ensureSeedChallenges = async () => {
  const count = await Challenge.countDocuments();
  if (count === 0) {
    await Challenge.insertMany(INITIAL_CHALLENGES);
  }
};

/**
 * @desc    Get all challenges
 * @route   GET /api/challenges
 * @access  Public / Optional Auth
 */
const getChallenges = async (req, res) => {
  try {
    await ensureSeedChallenges();

    const { category, difficulty, tag } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (difficulty && difficulty !== 'all') filter.difficulty = difficulty;
    if (tag && tag !== 'all') filter.tag = tag;

    const challenges = await Challenge.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: challenges.length,
      data: challenges
    });
  } catch (error) {
    console.error('getChallenges error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get single challenge by ID
 * @route   GET /api/challenges/:id
 * @access  Public
 */
const getChallengeById = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found.' });
    }
    return res.status(200).json({ success: true, data: challenge });
  } catch (error) {
    console.error('getChallengeById error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Join a challenge
 * @route   POST /api/challenges/:id/join
 * @access  Private
 */
const joinChallenge = async (req, res) => {
  try {
    const challengeId = req.params.id;
    const userId = req.user._id;

    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({ success: false, message: 'Challenge not found.' });
    }

    let progress = await UserChallengeProgress.findOne({ user: userId, challenge: challengeId });
    if (progress) {
      return res.status(400).json({ success: false, message: 'You have already joined this challenge.' });
    }

    progress = await UserChallengeProgress.create({
      user: userId,
      challenge: challengeId,
      progress: 0,
      status: 'active'
    });

    if (!challenge.participants.includes(userId)) {
      challenge.participants.push(userId);
      challenge.participantsCount = challenge.participants.length;
      await challenge.save();
    }

    return res.status(200).json({
      success: true,
      message: 'Successfully joined challenge.',
      data: progress
    });
  } catch (error) {
    console.error('joinChallenge error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Leave a challenge
 * @route   DELETE /api/challenges/:id/leave
 * @access  Private
 */
const leaveChallenge = async (req, res) => {
  try {
    const challengeId = req.params.id;
    const userId = req.user._id;

    await UserChallengeProgress.findOneAndDelete({ user: userId, challenge: challengeId });

    const challenge = await Challenge.findById(challengeId);
    if (challenge) {
      challenge.participants = challenge.participants.filter(p => p.toString() !== userId.toString());
      challenge.participantsCount = challenge.participants.length;
      await challenge.save();
    }

    return res.status(200).json({ success: true, message: 'Left challenge successfully.' });
  } catch (error) {
    console.error('leaveChallenge error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Get user's enrolled challenges and progress
 * @route   GET /api/user/challenges
 * @access  Private
 */
const getUserChallenges = async (req, res) => {
  try {
    const userId = req.user._id;
    const userProgress = await UserChallengeProgress.find({ user: userId })
      .populate('challenge')
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      count: userProgress.length,
      data: userProgress
    });
  } catch (error) {
    console.error('getUserChallenges error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Update challenge progress
 * @route   PUT /api/user/challenges/:id/progress
 * @access  Private
 */
const updateProgress = async (req, res) => {
  try {
    const challengeId = req.params.id;
    const userId = req.user._id;
    const { progress } = req.body;

    const progressValue = Math.min(100, Math.max(0, parseInt(progress) || 0));
    const isCompleted = progressValue === 100;

    let userProgress = await UserChallengeProgress.findOne({ user: userId, challenge: challengeId });
    if (!userProgress) {
      userProgress = await UserChallengeProgress.create({
        user: userId,
        challenge: challengeId,
        progress: progressValue,
        status: isCompleted ? 'completed' : 'active',
        completedAt: isCompleted ? new Date() : null
      });
    } else {
      userProgress.progress = progressValue;
      if (isCompleted && userProgress.status !== 'completed') {
        userProgress.status = 'completed';
        userProgress.completedAt = new Date();
      }
      await userProgress.save();
    }

    return res.status(200).json({
      success: true,
      message: 'Progress updated.',
      data: userProgress
    });
  } catch (error) {
    console.error('updateProgress error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

module.exports = {
  getChallenges,
  getChallengeById,
  joinChallenge,
  leaveChallenge,
  getUserChallenges,
  updateProgress
};
