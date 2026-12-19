import { Router } from 'express';
import { getTasks, createTask, updateTask, deleteTask, getDashboard } from '../controllers/taskController.js';
const router = Router();
router.get('/dashboard', getDashboard);
router.route('/').get(getTasks).post(createTask);
router.route('/:id').patch(updateTask).delete(deleteTask);
export default router;
