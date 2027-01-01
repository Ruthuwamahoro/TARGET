import { Router } from 'express';
import { createNewTask, getAllTasks, getTaskById } from '../controllers/tasksController.js';
const tasksRouter: Router = Router();
tasksRouter.post('/', createNewTask);
tasksRouter.get('/', getAllTasks);
tasksRouter.get('/:id', getTaskById);
export default tasksRouter;