import mongoose, { Schema } from 'mongoose';
import type { ITask } from '../types';


const TaskSchema = new Schema<ITask>(
    {
        task: { type: String, required: true },
        taskDone: { type: Boolean, required: true, default: false }
        , user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
    },
    { timestamps: true }
)

export const Task = mongoose.model<ITask>("Task", TaskSchema)