import { Router } from 'express';
import { getJobs, getJobById, createJob, updateJob, deleteJob, getCategories } from '../controllers/jobsController';
import authMiddleware from '../middleware/auth';

const router = Router();

router.get('/', getJobs);
router.get('/categories', getCategories);
router.get('/:id', getJobById);
router.post('/', authMiddleware, createJob);
router.put('/:id', authMiddleware, updateJob);
router.delete('/:id', authMiddleware, deleteJob);

export default router;
