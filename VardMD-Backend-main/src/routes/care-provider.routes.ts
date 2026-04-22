import { Router } from 'express';
import { CareProviderController } from '../controllers/care-provider.controller';

import {
  createCareProviderValidator,
  updateCareProviderValidator,
  createAvailabilityValidator,
  updateAvailabilityValidator,
  createOrUpdateMyProviderValidator
} from '../validators/care-provider.validator';
import { validate } from '../middlewares/validate.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { UserRole } from '@prisma/client';

const router = Router();

// Apply authentication middleware to all routes
router.use(authenticate);

// ------------------ PROVIDER CRUD ------------------

// Create or update my provider profile (PROVIDER role only)
router.post(
  '/me',
  authorize(UserRole.PROVIDER),
  createOrUpdateMyProviderValidator,
  validate,
  CareProviderController.createOrUpdateMyProvider
);

router.patch(
  '/me',
  authorize(UserRole.PROVIDER),
  createOrUpdateMyProviderValidator,
  validate,
  CareProviderController.createOrUpdateMyProvider
);

// Create a new provider (ADMIN only)
router.post(
  '/',
  authorize(UserRole.TENANT_ADMIN, UserRole.PATIENT),
  createCareProviderValidator,
  validate,
  CareProviderController.createProvider
);

// Get all providers (ADMIN & PATIENT can view)
router.get(
  '/',
  authorize(UserRole.TENANT_ADMIN, UserRole.PATIENT),
  CareProviderController.getProviders
);

// Get single provider by ID
router.get(
  '/:id',
  authorize(UserRole.TENANT_ADMIN, UserRole.PATIENT),
  CareProviderController.getProviderById
);

// Update provider (TENANT_ADMIN only)
router.patch(
  '/:id',
  authorize(UserRole.TENANT_ADMIN),
  updateCareProviderValidator,
  validate,
  CareProviderController.updateProvider
);

// Delete provider (ADMIN only)
router.delete(
  '/:id',
  authorize(UserRole.TENANT_ADMIN),
  CareProviderController.deleteProvider
);

// ------------------ PROVIDER AVAILABILITY ------------------

// Create availability for provider (PROVIDER or ADMIN)
router.post(
  '/:id/availability',
  authorize(UserRole.PROVIDER, UserRole.TENANT_ADMIN),
  createAvailabilityValidator,
  validate,
  CareProviderController.createAvailability
);

// Update availability (PROVIDER or ADMIN)
router.patch(
  '/availability/:availabilityId',
  authorize(UserRole.PROVIDER, UserRole.TENANT_ADMIN),
  updateAvailabilityValidator,
  validate,
  CareProviderController.updateAvailability
);

// Delete availability (PROVIDER or ADMIN)
router.delete(
  '/availability/:availabilityId',
  authorize(UserRole.PROVIDER, UserRole.TENANT_ADMIN),
  CareProviderController.deleteAvailability
);

export default router;
