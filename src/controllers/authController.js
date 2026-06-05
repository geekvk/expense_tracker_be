import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/env.js';

// In-memory blacklist for invalidated tokens (use Redis in production)
const tokenBlacklist = new Set();

export const isTokenBlacklisted = (token) => tokenBlacklist.has(token);

export const register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ message: 'username, email and password are required' });
        }

        const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const result = await pool.query(
            `INSERT INTO users (username, email, password_hash, role)
             VALUES ($1, $2, $3, 'user')
             RETURNING id, username, email, role`,
            [username, email, passwordHash]
        );

        return res.status(201).json({
            status: 201,
            message: 'User registered successfully',
            data: result.rows[0]
        });
    } catch (err) {
        next(err);
    }
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'email and password are required' });
        }

        const result = await pool.query(
            `SELECT id, username, email, password_hash, role FROM users WHERE email = $1`,
            [email]
        );

        const user = result.rows[0];
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const valid = await bcrypt.compare(password, user.password_hash);
        if (!valid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const payload = {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role
        };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN || '1d' });

        return res.status(200).json({
            status: 200,
            message: 'Login successful',
            data: { token, user: payload }
        });
    } catch (err) {
        next(err);
    }
};

export const logout = (req, res) => {
    const authHeader = req.headers.authorization || req.headers.autherization;
    const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

    if (token) {
        tokenBlacklist.add(token);
    }

    return res.status(200).json({ status: 200, message: 'Logged out successfully' });
};
