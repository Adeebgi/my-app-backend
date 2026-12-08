import { Router } from 'express';
import { getTagsController } from '../controller/tag.controller.js';
import { addTagController } from '../controller/tag.controller.js';
import { updateTagController } from '../controller/tag.controller.js';
import { deleteTagController } from '../controller/tag.controller.js';
import { authenticateJWT } from '../shared/auth.utils.js';
import { getAllPostsController } from '../controller/post.controller.js';
import { getTagBySlugController } from '../controller/tag.controller.js';



const router = Router();

router.get('/', getTagsController);
router.post('/', authenticateJWT, addTagController);
router.put('/', authenticateJWT, updateTagController);
router.delete('/', authenticateJWT, deleteTagController);
router.get('/getPostTagRelations/:postId', getAllPostsController);
router.get('/getTagBySlug/:slug', getTagBySlugController);

export default router;

