import { Router } from "express";
import { signupUser, userLogin } from "../controllers/userController.js";
const userRouter = Router();

userRouter.post("/signup", signupUser);
userRouter.post("/login", userLogin);

export default userRouter;
