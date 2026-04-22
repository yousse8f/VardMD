import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import { HealthcareProviderPortalController } from "../controllers/healthcareProviderPortal.controller";

const router = Router();

router.use(authenticate);

router.get('/me', HealthcareProviderPortalController.getMe);
router.get('/kpis-count', HealthcareProviderPortalController.kpisCount);
// router.get('/today-schedule', HealthcareProviderPortalController.todaySchedule);
router.get('/recent-activity', HealthcareProviderPortalController.recentActivity);

export default router;