import { body, param } from 'express-validator';

export const createPatientProfileValidator = [
  body('dateOfBirth')
    .notEmpty()
    .withMessage('Date of birth is required')
    .isISO8601()
    .withMessage('Invalid date format'),

  body('sex')
    .notEmpty()
    .withMessage('Sex is required')
    .isIn(['MALE', 'FEMALE', 'OTHER'])
    .withMessage('Invalid sex'),

  body('bloodGroup')
    .optional()
    .isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'])
    .withMessage('Invalid blood group'),

  body('emergencyContact.name')
    .optional()
    .isString()
    .withMessage('Emergency contact name must be a string'),

  body('emergencyContact.phone')
    .optional()
    .matches(/^(\+?[1-9]\d{6,14}|0\d{6,14})$/)
    .withMessage('Please provide a valid phone number')
];

export const updatePatientProfileValidator = [
  body('dateOfBirth')
    .optional()
    .isISO8601()
    .withMessage('Invalid date format'),

  body('sex')
    .optional()
    .isIn(['MALE', 'FEMALE', 'OTHER'])
    .withMessage('Invalid sex'),

  body('bloodGroup')
    .optional()
    .isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'])
    .withMessage('Invalid blood group')
];
