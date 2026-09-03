/**
 * @file app.js
 * @description Global Express application configuration.
 * Declares global middlewares (CORS, body-parsers) and mounts all API routes.
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

// ─── CORS ────────────────────────────────────────────────────────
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

app.use(cors({
  origin: getAllowedOrigins(),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// ─── BODY PARSING ────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ─── STATIC FILE SERVING (uploads) ───────────────────────────────
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// ─── API HEALTH CHECK ─────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'LiftLink API is running.', timestamp: new Date().toISOString() });
});

// ─── ROUTE MOUNTS ─────────────────────────────────────────────────
// Auth + User module (handles /api/auth/* and /api/user/*)
app.use('/api', require('./routes/userRoutes'));

// Gym browsing (public) + Gym owner management
app.use('/api', require('./routes/gymRoutes'));

// Admin module
app.use('/api/admin', require('./routes/adminRoutes'));

// Trainer public routes
app.use('/api', require('./routes/trainerRoutes'));

// Chat & Real-time Messaging
app.use('/api', require('./routes/chatRoutes'));

// Fitness Challenges
app.use('/api', require('./routes/challengeRoutes'));

// Community Feed
app.use('/api', require('./routes/communityRoutes'));

// AI Partner Matching
app.use('/api', require('./routes/partnerRoutes'));

// ─── GLOBAL ERROR HANDLING ────────────────────────────────────────
app.use(errorMiddleware);

// 404 fallback
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

module.exports = app;
