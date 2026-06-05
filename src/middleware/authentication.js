import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/env.js';
import { isTokenBlacklisted } from '../controllers/authController.js';

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.autherization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization header missing or malformed' });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'No Token' });
    }

    if (isTokenBlacklisted(token)) {
        return res.status(401).json({ message: 'Token has been invalidated. Please log in again.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}