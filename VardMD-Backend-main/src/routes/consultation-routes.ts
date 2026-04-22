import { Router } from "express";
import ConsultationController from "../controllers/consultation.controller";
import {
    createConsultationValidator,
    listConsultationsValidator,
    getConsultationValidator,
    updateConsultationValidator,
    cancelConsultationValidator,
    followUpValidator,
    confirmConsultationValidator,
    getByStatusValidator,
    hardDeleteConsultationValidator,
    postNotesValidator,
    putNotesValidator,
    requestRescheduleValidator,
    confirmRescheduleValidator,
    getConsultationCallModeValidator,
} from "../validators/consultation-validator";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

// Apply authentication to all routes
router.use(authenticate);

// CREATE consultation
router.post("/", createConsultationValidator, ConsultationController.createConsultation);

// LIST consultations for currently authenticated member (patient)
router.get("/my", ConsultationController.listMyConsultations);

// LIST consultations for currently authenticated provider (doctor)
router.get("/provider", ConsultationController.listProviderConsultations);

// GET consultation call mode 
router.get("/:id/call-mode", getConsultationCallModeValidator, ConsultationController.getConsultationCallMode);

// LIST consultations (filters, pagination)
router.get("/", listConsultationsValidator, ConsultationController.listConsultations);

// GET consultations by status
router.get("/status/:status", getByStatusValidator, ConsultationController.listConsultations); // reuse listConsultations with query param `status`

// CREATE follow-up consultation
router.post("/follow-up", followUpValidator, ConsultationController.createFollowUpConsultation);

// Verify payment for consultation (must be before /:id routes)
router.post("/payment/verify", ConsultationController.verifyPayment);

// Initialize payment for consultation (must be before /:id)
router.post("/:id/payment/initialize", ConsultationController.initializePayment);

// POST notes - Create consultation notes (must be before /:id)
router.post("/:id/notes", postNotesValidator, ConsultationController.postNotes);

// PUT notes - Update consultation notes (must be before /:id)
router.put("/:id/notes", putNotesValidator, ConsultationController.putNotes);

// CONFIRM / REJECT consultation (doctor action)
router.patch("/:id/confirm-consultation", confirmConsultationValidator, ConsultationController.confirmConsultation);

// REQUEST RESCHEDULE consultation (patient action)
router.post("/:id/request-reschedule", requestRescheduleValidator, ConsultationController.requestReschedule);

// ACCEPT RESCHEDULE consultation (doctor action)
router.patch(
    "/:id/confirm-reschedule", confirmRescheduleValidator, ConsultationController.confirmReschedule);

// HARD DELETE consultation (optional)
router.delete("/:id/hard-delete", hardDeleteConsultationValidator, ConsultationController.deleteConsultation);

// GET consultation details by ID
router.get("/:id", getConsultationValidator, ConsultationController.getConsultationDetails);

// UPDATE consultation (dynamic fields)
router.patch("/:id", updateConsultationValidator, ConsultationController.updateConsultation);

// CANCEL consultation (soft cancel)
router.delete("/:id", cancelConsultationValidator, ConsultationController.cancelConsultation);

export default router;
