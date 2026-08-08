/**
 * @file authValidator.js
 * @description Parameter validation rules checking authentication login/signup credentials.
 */

const { body } = require('express-validator');

const loginRules = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
];

module.exports = {
  loginRules,
};
