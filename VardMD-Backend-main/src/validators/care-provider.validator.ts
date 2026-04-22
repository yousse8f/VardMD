import { body, param, query } from 'express-validator';
import { ProviderStatus, AvailabilityStatus } from '@prisma/client';

// =================== CREATE CARE PROVIDER ===================
export const createCareProviderValidator = [
  body('tenantId')
    .notEmpty()
    .withMessage('Tenant ID is required')
    .withMessage('Invalid Tenant ID'),

  body('userId')
    .notEmpty()
    .withMessage('User ID is required')
    .isUUID()
    .withMessage('Invalid User ID'),

  body('profession')
    .notEmpty()
    .withMessage('Profession is required')
    .isString()
    .withMessage('Profession must be a string'),

  body('specialties')
    .optional()
    .isString()
    .withMessage('Specialties must be a strings'),

  body('licenseNo')
    .optional()
    .isString()
    .withMessage('License number must be a string'),

  body('licenseCountry')
    .optional()
    .isString()
    .withMessage('License country must be a string'),

  body('yearsExperience')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Years of experience must be a positive integer'),

  body('status')
    .notEmpty()
    .withMessage('Provider status is required')
    .isIn(Object.values(ProviderStatus))
    .withMessage('Invalid provider status'),

  body('bio')
    .optional()
    .isString()
    .withMessage('Bio must be a string'),

  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be between 0 and 5'),
];

// =================== UPDATE CARE PROVIDER ===================
export const updateCareProviderValidator = [
  param('id')
    .notEmpty()
    .withMessage('Provider ID is required')
    .isUUID()
    .withMessage('Invalid Provider ID'),

  body('profession')
    .optional()
    .isString()
    .withMessage('Profession must be a string'),

  body('specialties')
    .optional()
    .isArray()
    .withMessage('Specialties must be an array of strings'),

  body('licenseNo')
    .optional()
    .isString()
    .withMessage('License number must be a string'),

  body('licenseCountry')
    .optional()
    .isString()
    .withMessage('License country must be a string'),

  body('yearsExperience')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Years of experience must be a positive integer'),

  body('status')
    .optional()
    .isIn(Object.values(ProviderStatus))
    .withMessage('Invalid provider status'),

  body('bio')
    .optional()
    .isString()
    .withMessage('Bio must be a string'),

  body('rating')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be between 0 and 5'),
];

// =================== PROVIDER AVAILABILITY VALIDATION ===================
export const createAvailabilityValidator = [
  param('id')
    .notEmpty()
    .withMessage('Provider ID is required')
    .isUUID()
    .withMessage('Invalid Provider ID'),

  body('status')
    .notEmpty()
    .withMessage('Availability status is required')
    .isIn(Object.values(AvailabilityStatus))
    .withMessage('Invalid availability status'),

  body('tz')
    .optional()
    .isString()
    .withMessage('Timezone must be a string'),

  body('weekday')
    .optional()
    .isInt({ min: 0, max: 6 })
    .withMessage('Weekday must be between 0 (Sunday) and 6 (Saturday)'),

  body('startTime')
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage('Start time must be in HH:mm format'),

  body('endTime')
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage('End time must be in HH:mm format'),

  body('effectiveFrom')
    .optional()
    .isISO8601()
    .withMessage('Effective from must be a valid date'),

  body('effectiveTo')
    .optional()
    .isISO8601()
    .withMessage('Effective to must be a valid date'),
];

// =================== UPDATE AVAILABILITY VALIDATION ===================
export const updateAvailabilityValidator = [
  param('availabilityId')
    .notEmpty()
    .withMessage('Availability ID is required')
    .isUUID()
    .withMessage('Invalid Availability ID'),

  body('status')
    .optional()
    .isIn(Object.values(AvailabilityStatus))
    .withMessage('Invalid availability status'),

  body('tz')
    .optional()
    .isString()
    .withMessage('Timezone must be a string'),

  body('weekday')
    .optional()
    .isInt({ min: 0, max: 6 })
    .withMessage('Weekday must be between 0 (Sunday) and 6 (Saturday)'),

  body('startTime')
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage('Start time must be in HH:mm format'),

  body('endTime')
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage('End time must be in HH:mm format'),

  body('effectiveFrom')
    .optional()
    .isISO8601()
    .withMessage('Effective from must be a valid date'),

  body('effectiveTo')
    .optional()
    .isISO8601()
    .withMessage('Effective to must be a valid date'),
];

// =================== CREATE/UPDATE MY PROVIDER (FOR PROVIDER ROLE) ===================
export const createOrUpdateMyProviderValidator = [
  body('profession')
    .optional()
    .isString()
    .withMessage('Profession must be a string'),

  body('specialties')
    .optional()
    .isString()
    .withMessage('Specialties must be a string'),

  body('licenseNo')
    .optional()
    .isString()
    .withMessage('License number must be a string'),

  body('licenseCountry')
    .optional()
    .isString()
    .withMessage('License country must be a string'),

  body('yearsExperience')
    .optional()
    .custom((value) => {
      if (value === undefined || value === null || value === '') {
        return true; // Allow empty/undefined
      }
      const num = parseInt(value, 10);
      return !isNaN(num) && num >= 0;
    })
    .withMessage('Years of experience must be a positive integer'),

  body('bio')
    .optional()
    .isString()
    .withMessage('Bio must be a string'),
];
