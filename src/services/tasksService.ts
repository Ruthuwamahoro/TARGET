import tasksModel from "../models/tasks.js"
import type { ITask } from "../utils/tasks.js";
export const createTask = async (title: string, description: string) => {
    try{
        const newTask = await tasksModel.create({title,description})
        return newTask;
    } catch(error){
        console.log('Error creating task', error);
        throw error;
    }
}

export const getAllTasksService = async () => {
    try{
        const tasks = await tasksModel.find();
        return tasks;
    } catch(error){
        console.log('Error getting tasks', error);
        throw error;
    }
}

export const getTaskByIdService = async (id: string) => {
    try{
        const task = await tasksModel.findById(id);
        if(!task){
            throw new Error('Task not found');
        }
        return task;
    } catch(error){
        console.log('Error getting task by id', error);
        throw error;
    }
}


export const updateTask = async (id: string, data: Partial<ITask>) => {
    try{
        const dataValue = await tasksModel.findByIdAndUpdate(
            id,
            {$set: data},
            {
                new: true,
                runValidators: true
            }
        )
        if(!dataValue){
            throw new Error("Task not found")
        }

    } catch(error){
        throw error;
    }
}
export const deleteTask = async (id: string) => {
    try {
        const deletedTask = await tasksModel.findByIdAndDelete(id);

        if (!deletedTask) {
            throw new Error("Task not found");
        }

        return deletedTask;

    } catch (error) {
        throw error;
    }
};