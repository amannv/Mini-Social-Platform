import { Router } from "express";
import {
  createPost,
  getPosts,
  likePost,
  commentPost,
} from "../controllers/postController.js";
import userMiddleware from "../middleware/userMiddleware.js";
const postRouter = Router();

postRouter.post("/create", userMiddleware, createPost);
postRouter.get("/feed", getPosts);
postRouter.put("/:id/like", userMiddleware, likePost);
postRouter.put("/:id/comment", userMiddleware, commentPost);

export default postRouter;
