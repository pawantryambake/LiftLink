/**
 * @file server.js
 * @description Entry point for starting the LiftLink backend HTTP server.
 * Responsible for binding ports, logging initialization, and launching websockets server.
 */

const app = require('./app');
const http = require('http');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

dotenv.config();

// Connect to Database
connectDB();

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

// Initialize Websockets helper
// const { initSocket } = require('./socket/socket');
// initSocket(server);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

