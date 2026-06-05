import jwt from 'jsonwebtoken';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/env.js';

const user = {
    id: 1,
    username: 'testuser',
    email: 'testuser@example.com',
    role: 'admin',
    department: 'IT',
    accessLevel: 4
};

const token = jwt.sign(user,JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

console.log("Generated JWT Token:", token);
