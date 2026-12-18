import type { Document, Types } from "mongoose";

export interface ITask extends Document {
    task: string;
    taskDone: Boolean;
    createdAt: Date;
    updatedAt: Date;
    user: Types.ObjectId;
}
export interface IUser extends Document {
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}