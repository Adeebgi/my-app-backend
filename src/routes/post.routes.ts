import { Router } from "express";
import { addPostController, deletePostController, getAllPostsController, updatePostController } from "../controller/post.controller.js";
import { getPostBySlugController } from "../controller/post.controller.js";
import { authenticateJWT } from "../shared/auth.utils.js";


const router = Router();

router.get('/', getAllPostsController)
router.get('/slug/:slug', getPostBySlugController)
router.post('/', authenticateJWT, addPostController)
router.put('/',authenticateJWT, updatePostController)
router.delete('/',authenticateJWT, deletePostController)


export default router;