/**
 * @file trainerValidator.js
 * @description Parameter validation rules checking trainer specialization details.
 */

const { body } = require('express-validator');

const updateTrainerRules = [
  body('specialization').optional().isString().trim(),
];

module.exports = {
  updateTrainerRules,
};
