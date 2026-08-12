const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * @file authMiddleware.js
 * @description JWT verification middleware. Decodes token from the Authorization header.
 */
