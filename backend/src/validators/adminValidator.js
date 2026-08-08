/**
 * @file adminValidator.js
 * @description Parameter validation rules for admin actions.
 */

const { body } = require('express-validator');

const updateSettingsRules = [
  body('maintenanceMode').optional().isBoolean(),
];

module.exports = {
  updateSettingsRules,
};
