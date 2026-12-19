import { Router } from 'express';
import { getProjects, createProject, updateProject, deleteProject } from '../controllers/projectController.js';
const router = Router();
router.route('/').get(getProjects).post(createProject);
router.route('/:id').patch(updateProject).delete(deleteProject);
export default router;
