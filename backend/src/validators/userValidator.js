/**
 * @file userValidator.js
 * @description Parameter validation rules checking profile edits and preferences forms.
 */

const { body } = require('express-validator');

const updateProfileRules = [
  body('name').optional().isString().trim(),
  body('email').optional().isEmail(),
];

module.exports = {
  updateProfileRules,
};
