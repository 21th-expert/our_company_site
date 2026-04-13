import { Router } from 'express';
import { applyForJob, getApplications, updateApplicationStatus } from '../controllers/applicationsController';
import authMiddleware from '../middleware/auth';

const router = Router();

router.post('/', applyForJob);
router.get('/', authMiddleware, getApplications);
router.patch('/:id/status', authMiddleware, updateApplicationStatus);

export default router;
