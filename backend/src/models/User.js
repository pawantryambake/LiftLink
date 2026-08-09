const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const profileDetailsSchema = new mongoose.Schema({
  age: {
    type: Number,
    min: [0, 'Age cannot be negative']
  },
  weight: {
    type: Number,
    min: [0, 'Weight cannot be negative']
  },
  height: {
    type: Number,
    min: [0, 'Height cannot be negative']
  }
}, { _id: false });

const workoutHistoryItemSchema = new mongoose.Schema({
  workoutId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Workout'
  },
  title: String,
  date: {
    type: Date,
    default: Date.now
  },
  duration: Number,
  caloriesBurned: Number,
  details: mongoose.Schema.Types.Mixed
}, { timestamps: true });

const notificationSchema = new mongoose.Schema({
  title: String,
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'info'
  },
  isRead: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/, 'Please fill a valid email address']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  role: {
    type: String,
    default: 'user'
  },
  profileDetails: {
    type: profileDetailsSchema,
    default: {}
  },
  bookedMemberships: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Gym'
    }
  ],
  workoutHistory: [workoutHistoryItemSchema],
  notifications: [notificationSchema]
}, {
  timestamps: true
});

/**
 * Pre-save middleware hook to hash user password using bcryptjs before saving to database
 */
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

/**
 * Instance method to compare password during user login validation
 */
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;

