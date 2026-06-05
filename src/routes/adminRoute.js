import express from 'express';
import { getUsers, deleteUser } from '../controllers/adminController.js';
import { verifyToken } from '../middleware/authentication.js';
import { authorized } from '../middleware/authorized.js';
import { isAdmin } from '../policies/adminPolicy.js';

const router = express.Router();

// GET    /api/v1/admin/users      — list all users (admin only)
router.get('/users', verifyToken, authorized(isAdmin, null), getUsers);

// DELETE /api/v1/admin/users/:id  — remove a user (admin only)
router.delete('/users/:id', verifyToken, authorized(isAdmin, null), deleteUser);

export default router;
