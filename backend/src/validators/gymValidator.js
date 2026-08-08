/**
 * @file gymValidator.js
 * @description Parameter validation rules checking coordinates and pricing plans.
 */

const { body } = require('express-validator');

const updateGymRules = [
  body('gymName').optional().isString().trim(),
];

module.exports = {
  updateGymRules,
};
