import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
const tasksSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        default: uuidv4(),
        unique: true,
    },
    title:{
        type: String,
        required: true,
    },
    description: {
        type: String,
        default: '',
    },
    completed: {
        type: Boolean,
        default: false,
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const tasksModel = mongoose.model('tasks', tasksSchema);
export default tasksModel;