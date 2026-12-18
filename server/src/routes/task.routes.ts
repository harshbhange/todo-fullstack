import { Router } from "express";
import { createATask, deleteATask, getAllTask, updateATask } from "../controller/task.controller";
import { AuthMiddleWare } from "../middleware/auth.middleware";

const taskRoute = Router()

// crud create read update delete

taskRoute.use(AuthMiddleWare)
taskRoute.post('/add/task', createATask)            // create
taskRoute.get('/all/task', getAllTask)              // read
taskRoute.patch('/update/task', updateATask)        // update
taskRoute.delete('/delete/task', deleteATask)       // delete
export { taskRoute }