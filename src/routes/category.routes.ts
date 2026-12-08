import { Router } from 'express';
import { getCategories } from '../controller/category.controller.js';
import { addCategoryController } from '../controller/category.controller.js';
import { updateCategoryController } from '../controller/category.controller.js';
import { deleteCategoryController } from '../controller/category.controller.js';
import { authenticateJWT } from '../shared/auth.utils.js';
import { getCategoryBySlugController } from '../controller/category.controller.js';



const router = Router();
router.get('/', getCategories); // Default route to fetch categories
router.post('/',authenticateJWT, addCategoryController);
router.put('/', authenticateJWT, updateCategoryController);
router.delete('/',authenticateJWT, deleteCategoryController);
router.get('/slug/:slug',  getCategoryBySlugController);

export default router;