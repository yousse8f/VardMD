import { Router } from 'express';
import { VideoSessionController } from '../controllers/videoSession.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

// Apply authentication to all routes
router.use(authenticate);

// Create a new video session (when call starts)
router.post('/', VideoSessionController.createVideoSession);

// Get session by ID
router.get('/:id', VideoSessionController.getSession);

// Get active session for a consultation
router.get('/consultation/:consultationId/active', VideoSessionController.getActiveSessionByConsultation);

// List all sessions for a consultation
router.get('/consultation/:consultationId', VideoSessionController.listSessionsByConsultation);

// Update session - member joined
router.patch('/:id/member-joined', VideoSessionController.memberJoined);

// Update session - end session
router.patch('/:id/end', VideoSessionController.endSession);

export default router;

