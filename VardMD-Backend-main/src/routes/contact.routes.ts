import { Router } from 'express';
import { ContactController } from '../controllers/contact.controller';
import { contactFormValidator } from '../validators/contact.validator';
import { validate } from '../middlewares/validate.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { UserRole } from '@prisma/client';

const router = Router();

router.post(
  '/',
  contactFormValidator,
  validate,
  ContactController.submitContactForm
);

router.get(
  '/',
  authenticate,
  authorize(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN),
  ContactController.getAllContactForms
);

router.get(
  '/:id',
  authenticate,
  authorize(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN),
  ContactController.getContactForm
);

router.patch(
  '/:id',
  authenticate,
  authorize(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN),
  ContactController.updateContactFormStatus
);

router.delete(
  '/:id',
  authenticate,
  authorize(UserRole.SUPER_ADMIN, UserRole.TENANT_ADMIN),
  ContactController.deleteContactForm
);

export default router;
