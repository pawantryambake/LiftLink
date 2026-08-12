/**
 * @file Attendance.js
 * @description Full Mongoose schema for gym attendance/check-in records.
 */

const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    gym: { type: mongoose.Schema.Types.ObjectId, ref: 'Gym', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    membership: { type: mongoose.Schema.Types.ObjectId, ref: 'Membership', default: null },
    checkInTime: { type: Date, default: Date.now },
    checkOutTime: { type: Date, default: null },
    date: { type: String, required: true }, // YYYY-MM-DD for easy day-level queries
    duration: { type: Number, default: 0 }, // minutes
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

attendanceSchema.index({ gym: 1, date: 1 });
attendanceSchema.index({ user: 1 });

module.exports = mongoose.models.Attendance || mongoose.model('Attendance', attendanceSchema);
