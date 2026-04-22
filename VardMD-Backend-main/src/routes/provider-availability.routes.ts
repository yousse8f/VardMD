import { Router } from "express";
import ProviderAvailabilityController from "../controllers/provider-availability.controller";

import {

    createAvailabilityValidator,
    updateAvailabilityValidator
} from '../validators/provider-availability.validator';
import { validate } from '../middlewares/validate.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { UserRole } from '@prisma/client';
const router = Router();

router.get("/:providerId", ProviderAvailabilityController.getByProvider);

router.get('/:providerId/modes', ProviderAvailabilityController.getConsultationModes);

//protected routes

router.use(authenticate);
// Create multiple slots for a provider
router.post("/", authorize(UserRole.TENANT_ADMIN, UserRole.PROVIDER), createAvailabilityValidator,
    validate, ProviderAvailabilityController.createProviderAvailability);



// Update single availability slot
router.patch("/:id", authorize(UserRole.TENANT_ADMIN, UserRole.PROVIDER), updateAvailabilityValidator,
    validate, ProviderAvailabilityController.update);

// Delete single availability slot
router.delete("/:id", authorize(UserRole.TENANT_ADMIN, UserRole.PROVIDER), ProviderAvailabilityController.delete);

export default router;
