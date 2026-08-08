/**
 * @file app.js
 * @description Global Express application configuration.
 * Declares global middlewares (CORS, body-parsers) and maps modular API routes.
 */

const express = require('express');
const cors = require('cors');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'LiftLink API server is active' });
});

// Modular Route Mounts
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/user', require('./routes/userRoutes'));
app.use('/api/gym', require('./routes/gymRoutes'));
app.use('/api/trainer', require('./routes/trainerRoutes'));
app.use('/api/workout', require('./routes/workoutRoutes'));
app.use('/api/challenge', require('./routes/challengeRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));
app.use('/api/notification', require('./routes/notificationRoutes'));

// Global Error handling middleware
app.use(errorMiddleware);

module.exports = app;
