import { Router } from 'express';
import { ChatController } from '../controllers/chat.controller';
import { authenticate } from '../middlewares/auth.middleware';


const router = Router();

router.use(authenticate);

router.get('/threads', ChatController.getThreads);
router.post('/threads', ChatController.createOrGetThread);
router.get('/:threadId/messages', ChatController.getMessages);
router.get('/provider/patients', ChatController.getProviderPatientChats);
router.post('/messages', ChatController.sendMessage);

export default router;