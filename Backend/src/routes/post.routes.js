import { Router } from "express";
import { createPost, deletePost, getPost, updatePost } from "../controllers/posts.controller.js";

const postRouter = Router()

postRouter.route('/create').post(createPost)
postRouter.route('/getPosts').get(getPost)
postRouter.route('/update/:id').patch(updatePost)
postRouter.route('/delete/:id').delete(deletePost)

export default postRouter 