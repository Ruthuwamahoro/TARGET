import express, { type Application} from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
import tasksRouter from './routes/tasksRoutes.js';
const app: Application = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())
app.use('/api/v1/tasks', tasksRouter);
connectDB();
export default app;