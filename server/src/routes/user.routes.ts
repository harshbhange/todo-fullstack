import { Router } from "express";
import { createUser, getUser, logout } from "../controller/user.controller";
import { AuthMiddleWare } from "../middleware/auth.middleware";

const userRoute = Router();

userRoute.post("/create/user", createUser);
userRoute.post("/log-out/user", logout);
userRoute.use(AuthMiddleWare);
userRoute.get("/get/user", getUser);

export { userRoute };
