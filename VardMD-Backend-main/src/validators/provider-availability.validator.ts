import { body, param } from 'express-validator';

// Allowed status values
const availabilityStatuses = ['ON', 'OFF'];

export const createAvailabilityValidator = [
    // providerId is optional; if omitted, backend resolves from authenticated user
    body('providerId')
        .optional()
        .isUUID()
        .withMessage('Invalid Provider ID'),

    body('slots')
        .isArray({ min: 1 })
        .withMessage('Slots must be a non-empty array'),

    body('slots.*.status')
        .notEmpty()
        .withMessage('Availability status is required')
        .isIn(availabilityStatuses)
        .withMessage('Invalid availability status'),

    body('slots.*.tz')
        .notEmpty()
        .withMessage('Timezone is required')
        .isString()
        .withMessage('Timezone must be a string, e.g., "Africa/Lagos"'),

    body('slots.*.weekday')
        .notEmpty()
        .withMessage('Weekday is required')
        .isInt({ min: 0, max: 6 })
        .withMessage('Weekday must be an integer between 0 (Sunday) and 6 (Saturday)'),

    body('slots.*.startTime')
        .notEmpty()
        .withMessage('Start time is required')
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage('Start time must be in HH:MM 24-hour format'),

    body('slots.*.endTime')
        .notEmpty()
        .withMessage('End time is required')
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage('End time must be in HH:MM 24-hour format'),

    body('slots.*.effectiveFrom')
        .optional()
        .isISO8601()
        .withMessage('Effective From must be a valid date'),

    body('slots.*.effectiveTo')
        .optional()
        .isISO8601()
        .withMessage('Effective To must be a valid date'),
];


export const updateAvailabilityValidator = [
    param('id')
        .trim()
        .notEmpty()
        .withMessage('Availability ID is required')
        .isUUID()
        .withMessage('Invalid Availability ID'),
    body('providerId')
        .optional()
        .isUUID()
        .withMessage('Invalid Provider ID'),
    body('status')
        .optional()
        .trim()
        .isIn(availabilityStatuses)
        .withMessage('Invalid availability status'),

    body('tz')
        .optional()
        .trim()
        .isString()
        .withMessage('Timezone must be a valid string, e.g., "Africa/Lagos"'),

    body('weekday')
        .optional()
        .notEmpty()
        .isInt({ min: 0, max: 6 })
        .withMessage('Weekday must be an integer between 0 (Sunday) and 6 (Saturday)'),

    body('startTime')
        .optional()
        .trim()
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage('Start time must be in HH:MM 24-hour format'),

    body('endTime')
        .optional()
        .trim()
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage('End time must be in HH:MM 24-hour format'),

    body('effectiveFrom')
        .optional()
        .trim()
        .isISO8601()
        .withMessage('Effective From must be a valid date'),

    body('effectiveTo')
        .optional()
        .trim()
        .isISO8601()
        .withMessage('Effective To must be a valid date'),
];
