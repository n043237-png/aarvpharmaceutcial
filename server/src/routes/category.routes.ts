import { Router } from 'express';
import { getCategories, getConcerns } from '../controllers/category.controller.js';

const router = Router();

router.get('/categories', getCategories);
router.get('/concerns', getConcerns);

export default router;
