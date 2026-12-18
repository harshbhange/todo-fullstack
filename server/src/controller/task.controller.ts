import type { Response, Request } from "express"
import { TaskZodSchema } from "../schema/zod.schema"
import { Task } from "../models/task.model";
import mongoose from "mongoose";

export const createATask = async (req: Request, res: Response) => {
    const userId = req?.user?.id
    const result = TaskZodSchema.safeParse(req.body)
    if (!result.success) {
        return res.status(400).json({
            message: "Validation failed",
            errors: result.error.format(),
        });
    } try {
        const task = await Task.create({
            task: result.data.task,
            taskDone: result.data.taskDone,
            user: userId
        })
        if (!task) {
            return res.status(401).json({ message: "Unable to add task" })
        }
        return res.status(200).json({ message: "Task Added" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal server error", error,
        });
    }
}
export const getAllTask = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        // console.log(userId) userid is their
        const tasks = await Task.find({
            user: new mongoose.Types.ObjectId(userId),
        });
        // but no response
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks,
        });
    } catch (error) {
        console.error(error)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch user tasks',
        });
    }

}
export const updateATask = async (req: Request, res: Response) => {
    const taskId = req.query.taskId;
    const userId = req.user?.id;

    // 1. Check required IDs
    if (typeof taskId !== "string" || !userId) {
        return res.status(400).json({
            success: false,
            message: "User ID or Task ID missing"
        });
    }

    // 2. Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    // 3. Validate request body
    const result = TaskZodSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: result.error.format()
        });
    }

    try {
        // 4. Find and update task belonging to this user
        const updatedTask = await Task.findOneAndUpdate(
            {
                _id: taskId,
                user: userId
            },
            {
                $set: result.data
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );
        // 5. Check if task exists
        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        // 6. Send response
        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask
        });

    } catch (error) {
        console.error("Update Task Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update task"
        });
    }
};
export const deleteATask = async (req: Request, res: Response) => {
    const userId = req.user.id
    const taskId = req.query.taskId
    if (typeof taskId !== "string" || !userId) {
        return res.status(400).json({
            success: false,
            message: "User ID or Task ID missing"
        });
    }

    // 2. Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }
    try {
        const deleteTask = await Task.deleteOne({ _id: taskId })
        return res.json({ message: "task deleted", deleteTask })
    } catch (error) {
        console.error(error)
        res.status(500).json({
            success: false,
            message: 'Failed to fetch user tasks',
        });
    }
}