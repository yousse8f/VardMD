import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import {
    signupValidator, signinValidator, verifyEmailValidator,
    forgotPasswordValidator, resendEmailVerificationValidator, resetPasswordValidator, checkMFAStatusValidator,
    verifyMFAEmailValidator, setupAuthenticatorValidator
} from '../validators/auth.validator';
import { validate } from '../middlewares/validate.middleware';
import { authenticate } from '../middlewares/auth.middleware';
import { uploadSingle } from '../middlewares/upload.middleware';

const router = Router();

router.post('/signup', signupValidator, validate, AuthController.signup);
router.post('/signin', signinValidator, validate, AuthController.signin);
router.post('/verify-email', verifyEmailValidator, validate, AuthController.verifyEmail);
router.get('/verify-email', AuthController.verifyEmailFromLink);
router.post('/logout', authenticate, AuthController.logout);
router.get('/me', authenticate, AuthController.getCurrentUser);
router.post('/refresh-token', AuthController.refreshToken);
router.post('/forgot-password', forgotPasswordValidator, validate, AuthController.forgotPassword);
router.post('/resend-email', resendEmailVerificationValidator, validate, AuthController.resendEmailVerification);
router.post('/reset-password', resetPasswordValidator, validate, AuthController.resetPassword);
router.post('/resend-verification-email', resendEmailVerificationValidator, validate, AuthController.resendEmailVerification);
router.get('/mfa-status/:userId', checkMFAStatusValidator, validate, AuthController.checkMFAStatus);
router.get('/mfa-status', validate, AuthController.getMFAEnabledUsers);
router.post('/verify-mfa-email', verifyMFAEmailValidator, validate, AuthController.verifyMFAEmail);
router.get('/setup-authenticator', authenticate, AuthController.setupAuthenticator);
router.post('/verify-authenticator', authenticate, AuthController.verifyTOTPAuthenticator);
router.patch('/update/me/:id', authenticate, uploadSingle('profilePicture'), AuthController.updateProfile);


export default router;