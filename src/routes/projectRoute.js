import express from 'express';
import { viewProject, updateProject } from '../controllers/projectController.js';
import { verifyToken } from '../middleware/authentication.js';

const router = express.Router();

// route to view all projects
router.get("/:id", verifyToken, viewProject);

// route to update a project
router.put("/:id", verifyToken, updateProject);

export default router;