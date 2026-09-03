/**
 * @file authController.js
 * @description Full authentication controller for register, login, getMe, logout, forgotPassword, resetPassword.
 */

const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');
const Gym = require('../../models/Gym');
const PasswordResetToken = require('../../models/PasswordResetToken');
const { sendPasswordResetEmail } = require('../../services/emailService');

const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET || 'liftlink_default_secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '30d' }
  );
};

/**
 * @desc    Register a new user or gym owner
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res) => {
  try {
    const { name, email, password, role, phone, gymName } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    if (!password || String(password).length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
    }

    const cleanEmail = String(email).toLowerCase().trim();

    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }

    const allowedRoles = ['user', 'gymOwner'];
    const userRole = allowedRoles.includes(role) ? role : 'user';
    const accountStatus = userRole === 'gymOwner' ? 'pending' : 'approved';
    const isActive = userRole !== 'gymOwner';

    const user = await User.create({
      name: String(name).trim(),
      email: cleanEmail,
      password,
      role: userRole,
      phone: phone || '',
      gymName: gymName || '',
      accountStatus,
      isActive,
    });

    if (userRole === 'gymOwner' && gymName) {
      const gym = await Gym.create({
        owner: user._id,
        name: gymName,
        status: 'pending',
        isVerified: false,
      });
      user.gym = gym._id;
      await user.save();
    }

    const token = generateToken(user._id);

    const message = userRole === 'gymOwner'
      ? 'Registration submitted successfully. Your gym owner account is pending admin approval.'
      : 'Account created successfully.';

    return res.status(201).json({
      success: true,
      message,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        accountStatus: user.accountStatus,
        gymName: user.gymName,
        avatar: user.avatar,
        onboardingCompleted: user.onboardingCompleted,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    return res.status(500).json({ success: false, message: 'Server error during registration.', error: error.message });
  }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Role-specific account status checks for Gym Owners
    if (user.role === 'gymOwner') {
      if (user.accountStatus === 'pending') {
        return res.status(403).json({
          success: false,
          message: 'Your account is awaiting admin approval.',
          status: 'pending',
        });
      }
      if (user.accountStatus === 'rejected' || user.accountStatus === 'suspended' || !user.isActive) {
        return res.status(403).json({
          success: false,
          message: 'Your gym owner account has been suspended or rejected. Please contact the administrator.',
          status: user.accountStatus || 'suspended',
        });
      }
    } else {
      if (!user.isActive) {
        return res.status(403).json({ success: false, message: 'Account is suspended. Contact support.' });
      }
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        accountStatus: user.accountStatus,
        gymName: user.gymName,
        avatar: user.avatar,
        bio: user.bio,
        phone: user.phone,
        fitnessLevel: user.fitnessLevel,
        fitnessGoals: user.fitnessGoals,
        location: user.location,
        age: user.age,
        weight: user.weight,
        height: user.height,
        onboardingCompleted: user.onboardingCompleted,
        gym: user.gym,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: 'Server error during login.', error: error.message });
  }
};

/**
 * @desc    Get current authenticated user
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password').populate('gym', 'name city status');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.status(200).json({ success: true, user, data: user });
  } catch (error) {
    console.error('GetMe error:', error);
    return res.status(500).json({ success: false, message: 'Server error.', error: error.message });
  }
};

/**
 * @desc    Logout (client-side token removal)
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logout = async (req, res) => {
  return res.status(200).json({ success: true, message: 'Logged out successfully.' });
};

/**
 * @desc    Forgot Password — Send password reset link
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, message: 'Email address is required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (user && user.isActive) {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

      await PasswordResetToken.deleteMany({ user: user._id });

      const expiresAt = new Date(Date.now() + 20 * 60 * 1000);
      await PasswordResetToken.create({
        user: user._id,
        tokenHash,
        expiresAt,
      });

      // Also set on user document for direct token validation
      user.resetPasswordToken = tokenHash;
      user.resetPasswordExpires = expiresAt;
      await user.save();

      await sendPasswordResetEmail({
        to: user.email,
        name: user.name,
        token: rawToken,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'If an account exists for this email, a password reset link has been sent.',
    });
  } catch (error) {
    console.error('forgotPassword error:', error);
    return res.status(500).json({ success: false, message: 'Server error processing request.', error: error.message });
  }
};

/**
 * @desc    Reset Password — Verify token and update password
 * @route   POST /api/auth/reset-password
 * @access  Public
 */
const resetPassword = async (req, res) => {
  try {
    const { token, resetToken, password, newPassword } = req.body;
    const targetToken = token || resetToken;
    const targetPassword = password || newPassword;

    if (!targetToken || !targetPassword) {
      return res.status(400).json({ success: false, message: 'Token and new password are required.' });
    }

    if (targetPassword.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    const tokenHash = crypto.createHash('sha256').update(targetToken).digest('hex');

    let user = null;

    const resetRecord = await PasswordResetToken.findOne({
      tokenHash,
      usedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (resetRecord) {
      user = await User.findById(resetRecord.user);
      resetRecord.usedAt = new Date();
      await resetRecord.save();
    } else {
      user = await User.findOne({
        resetPasswordToken: tokenHash,
        resetPasswordExpires: { $gt: new Date() },
      });
    }

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired password reset token.',
      });
    }

    user.password = targetPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Password has been reset successfully. You can now log in.',
    });
  } catch (error) {
    console.error('resetPassword error:', error);
    return res.status(500).json({ success: false, message: 'Server error resetting password.', error: error.message });
  }
};

module.exports = {
  register,
  login,
  getMe,
  logout,
  forgotPassword,
  resetPassword,
};
