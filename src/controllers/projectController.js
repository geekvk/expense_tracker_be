import { projects } from '../models/data/projectData.js';
import { authorized } from '../middleware/authorized.js';
import { canViewProject } from '../policies/projectPolicy.js';


// standard response 
const handleResponse = (res, statusCode, message, project = null) => {
    res.status(statusCode).json({
        status: statusCode,
        message,
        data: project
    });
}


export const viewProject = (req, res) => {
    const projectId = parseInt(req.params.id);
    const project = getProjectById(projectId, res);
    console.log("View Project Controller");
    authorized(canViewProject, project)(req, res, () => {
        handleResponse(res, 200, 'Project retrieved successfully', project);
    });
}

export const updateProject = (req, res) => {
    console.log("Update Project Controller");
}

const getProjectById = (id, res) => {
    const project = projects.find(project => project.id === id);
    if (!project) {
        handleResponse(res, 404, 'Project not found');
    }
    return project;
}