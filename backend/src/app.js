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

// Routing mounts
app.use('/api/user', require('./routes/userRoutes'));

// Global Error handling middleware
app.use(errorMiddleware);

module.exports = app;

