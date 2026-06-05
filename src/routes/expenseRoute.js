import express from 'express';
import {
    createExpense,
    getExpenses,
    getExpense,
    updateExpense,
    deleteExpense
} from '../controllers/expenseController.js';
import { verifyToken } from '../middleware/authentication.js';

const router = express.Router();

router.use(verifyToken); // all expense routes require a valid JWT

router.post('/',     createExpense);
router.get('/',      getExpenses);
router.get('/:id',   getExpense);
router.put('/:id',   updateExpense);
router.delete('/:id', deleteExpense);

export default router;
