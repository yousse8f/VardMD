import { Router } from 'express';
// Assuming you have an auth middleware
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { getNotifications, markAsRead, markAllAsRead } from '../controllers/notificationController';

const router = Router();

// Protect all routes
router.use(authenticate);

router.get('/', getNotifications);
router.patch('/:id/read', markAsRead);
router.patch('/read-all', markAllAsRead);

export default router;
