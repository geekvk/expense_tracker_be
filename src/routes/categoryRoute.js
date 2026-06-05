import express from 'express';
import { getCategories, createCategory } from '../controllers/categoryController.js';
import { verifyToken } from '../middleware/authentication.js';

const router = express.Router();

router.use(verifyToken);

router.get('/',  getCategories);
router.post('/', createCategory);

export default router;
