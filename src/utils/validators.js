const { body } = require('express-validator');

const incidentValidation = [
  body('lat').exists().isFloat({ min: -90, max: 90 }),
  body('lon').exists().isFloat({ min: -180, max: 180 }),
  body('confidence').optional().isFloat({ min: 0, max: 1 }),
  body('speed').optional().isFloat({ min: 0 }),
];

module.exports = {
  incidentValidation
};
