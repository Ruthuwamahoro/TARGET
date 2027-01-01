import { createTask, getAllTasksService, getTaskByIdService, updateTask } from "../services/tasksService.js";
import type { Request, Response } from 'express';
export const createNewTask = async (req: Request, res: Response) => {
    try{
        const {title, description} = req.body;
        if(!title){
            return res.status(400).json({message: 'Title is required'});
        }
        if(!description){
            return res.status(400).json({message: 'Description is required'});
        }
        const newTask = await createTask(title, description);
        res.status(201).json(newTask);
    } catch(error){
        res.status(500).json({message: 'Error creating task', error: error});
    }
}

export const getAllTasks = async (req: Request, res: Response) => {
    try{
        const tasks = await getAllTasksService();
        res.status(200).json(tasks);
    } catch(error){
        res.status(500).json({message: 'Error getting tasks', error: error});
    }
}

export const getTaskById = async (req: Request, res: Response) => {
    try{
        const {id} = req.params;
        if(!id){
            return res.status(400).json({message: 'Id is required'});
        }
        const task = await getTaskByIdService(id as string);
        res.status(200).json(task);
    } catch(error){
        res.status(500).json({message: 'Error getting task by id', error: error});
    }
}

// export const updateTaskController = async(req: Request, res: Response) => {
//     try {
//         const {id} = req.params;
//         const data = await req.body
//         const updatedTask = await updateTask(id,data);
//         return res.status(200).json({
//             success: true,
//             message: "Task updated successfully",
//             data: updated
//         })
        
//     } catch (error) {
        
//     }

// }

// export const updateTask = async (req: Request, res: Response) => {
//     try{
//         const {id} = req.params;
//         const {title, description} = req.body;
//         const updatedTask = await updateTask(id, title, description);
//         res.status(200).json(updatedTask);
//     } catch(error){
//         res.status(500).json({message: 'Error updating task', error: error});
//     }
// }