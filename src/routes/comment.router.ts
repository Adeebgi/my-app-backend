
import { Router } from "express";
import {
  addCommentController,
  deleteCommentController,
  getPostCommentsController,
  updateCommentController,
} from "../controller/comment.controller.js";
import { authenticateJWT } from "../shared/auth.utils.js";

const router = Router();

router.get("/:postId", getPostCommentsController);
router.post("/", authenticateJWT, addCommentController);
router.put("/", authenticateJWT, updateCommentController);
router.delete("/", authenticateJWT, deleteCommentController);

export default router;