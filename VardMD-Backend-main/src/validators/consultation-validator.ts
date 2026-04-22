import { body, query, param } from "express-validator";
import { validate } from "../middlewares/validate.middleware";

export const createConsultationValidator = [
    body("providerId").isUUID().withMessage("Valid providerId required"),
    body("reason").isString().isLength({ min: 5, max: 500 }).withMessage("Reason must be 5-500 characters"),
    body("subscriptionId").optional().isUUID().withMessage("subscriptionId must be a valid UUID"),
    body("notes").optional().isString().isLength({ max: 2000 }),
    body("consultationType").optional().isString().isLength({ max: 100 }),
    body("providerType").optional().isString().isLength({ max: 100 }),
    body("amount").optional().isNumeric().withMessage("Amount must be a number"),
    body("currency").optional().isString().isLength({ min: 3, max: 3 }).withMessage("Currency must be 3 characters (e.g., NGN, USD)"),
    body("startedAt").optional().isISO8601().withMessage("startedAt must be a valid ISO date"),
    body("status").optional().isIn(["PENDING", "SCHEDULED", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELED"]).withMessage("Invalid status"),
    body("consultationMode").optional().isIn(["video", "audio", "inperson"]).withMessage("consultationMode must be video, audio, or inperson"),
    validate
];

export const getConsultationCallModeValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    validate
];

export const listConsultationsValidator = [
    query("memberId").optional().isUUID(),
    query("providerId").optional().isUUID(),
    query("status").optional().isIn(["PENDING", "SCHEDULED", "COMPLETED", "CANCELED"]),
    query("page").optional().isInt({ min: 1 }).toInt(),
    query("limit").optional().isInt({ min: 1, max: 50 }).toInt(),
    validate
];

export const getConsultationValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    validate
];

export const requestRescheduleValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    body("requestedTime").optional().isISO8601().withMessage("requestedTime must be a valid ISO date"),
    validate
];

export const confirmRescheduleValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    body("confirmed").optional().isBoolean().withMessage("confirmed must be a boolean"),
    validate
];

export const updateConsultationValidator = [
    param("id").isUUID(),
    body("status").optional().isIn(["PENDING", "SCHEDULED", "COMPLETED", "CANCELED"]),
    body("reason").optional().isString(),
    body("notes").optional().isString(),
    validate
];

export const cancelConsultationValidator = [
    param("id").isUUID(),
    validate
];

export const followUpValidator = [
    body("consultationId").isUUID().withMessage("Valid consultationId consultation ID required"),
    body("providerId").isUUID().withMessage("Valid providerId required"),
    body("channel").isIn(["video", "chat", "inperson"]).withMessage("Channel must be video, chat or inperson"),
    body("scheduledAt").optional().isISO8601().withMessage("scheduledAt must be valid ISO date"),
    validate
];

// ✅ New validators for missing routes

// Confirm / Reject consultation
export const confirmConsultationValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    body("status").isIn(["CONFIRMED", "REJECTED"]).withMessage("Status must be CONFIRMED or REJECTED"),
    body("notes").optional().isString().isLength({ max: 2000 }),
    validate
];

// Hard delete consultation
export const hardDeleteConsultationValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    validate
];

// Get consultations by status
export const getByStatusValidator = [
    param("status").isIn(["PENDING", "SCHEDULED", "COMPLETED", "CANCELED"]).withMessage("Invalid status"),
    validate
];

// POST notes validator
export const postNotesValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    body("subjective").optional().isString().isLength({ max: 5000 }).withMessage("Subjective must be max 5000 characters"),
    body("objective").optional().isString().isLength({ max: 5000 }).withMessage("Objective must be max 5000 characters"),
    body("assessment").optional().isString().isLength({ max: 5000 }).withMessage("Assessment must be max 5000 characters"),
    body("plan").optional().isString().isLength({ max: 5000 }).withMessage("Plan must be max 5000 characters"),
    validate
];

// PUT notes validator
export const putNotesValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    body("subjective").optional().isString().isLength({ max: 5000 }).withMessage("Subjective must be max 5000 characters"),
    body("objective").optional().isString().isLength({ max: 5000 }).withMessage("Objective must be max 5000 characters"),
    body("assessment").optional().isString().isLength({ max: 5000 }).withMessage("Assessment must be max 5000 characters"),
    body("plan").optional().isString().isLength({ max: 5000 }).withMessage("Plan must be max 5000 characters"),
    validate
];

// POST closeout validator
export const postCloseoutValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    body("subjective").optional().isString().isLength({ max: 5000 }).withMessage("Subjective must be max 5000 characters"),
    body("objective").optional().isString().isLength({ max: 5000 }).withMessage("Objective must be max 5000 characters"),
    body("assessment").optional().isString().isLength({ max: 5000 }).withMessage("Assessment must be max 5000 characters"),
    body("plan").optional().isString().isLength({ max: 5000 }).withMessage("Plan must be max 5000 characters"),
    body("closedAt").optional().isISO8601().withMessage("closedAt must be a valid ISO date"),
    validate
];

// PUT closeout validator
export const putCloseoutValidator = [
    param("id").isUUID().withMessage("Valid consultation ID required"),
    body("subjective").optional().isString().isLength({ max: 5000 }).withMessage("Subjective must be max 5000 characters"),
    body("objective").optional().isString().isLength({ max: 5000 }).withMessage("Objective must be max 5000 characters"),
    body("assessment").optional().isString().isLength({ max: 5000 }).withMessage("Assessment must be max 5000 characters"),
    body("plan").optional().isString().isLength({ max: 5000 }).withMessage("Plan must be max 5000 characters"),
    body("closedAt").optional().isISO8601().withMessage("closedAt must be a valid ISO date"),
    validate
];
