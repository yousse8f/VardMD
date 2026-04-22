import { Router } from 'express';
import { PatientController } from '../controllers/patient.controller';
import {
  createPatientProfileValidator,
  updatePatientProfileValidator
} from '../validators/patient.validator';
import { validate } from '../middlewares/validate.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { uploadSingle } from '../middlewares/upload.middleware';
import { UserRole } from '@prisma/client';

const router = Router();

router.use(authenticate);

router.get(
  '/profile',
  authorize(UserRole.PATIENT, UserRole.MEMBER),
  PatientController.getProfile
);

router.post(
  '/profile',
  authorize(UserRole.PATIENT, UserRole.MEMBER),
  createPatientProfileValidator,
  validate,
  PatientController.createProfile
);

router.patch(
  '/profile',
  authorize(UserRole.PATIENT, UserRole.MEMBER),
  updatePatientProfileValidator,
  validate,
  PatientController.updateProfile
);

router.post(
  '/profile-picture',
  authorize(UserRole.PATIENT, UserRole.MEMBER),
  uploadSingle('profilePicture'),
  PatientController.uploadProfilePicture
);

router.get(
  '/consultations-summary',
  authorize(UserRole.PATIENT, UserRole.MEMBER),
  PatientController.getPatientConsultationsSummary
);

router.get(
  '/',
  PatientController.getPatientByUserId
);

export default router;
