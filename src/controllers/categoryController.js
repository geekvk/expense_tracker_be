import pool from '../config/db.js';

export const getCategories = async (req, res, next) => {
    try {
        const result = await pool.query('SELECT id, name FROM categories ORDER BY name ASC');
        return res.status(200).json({
            status: 200,
            message: 'Categories fetched successfully',
            data: result.rows
        });
    } catch (err) {
        next(err);
    }
};

export const createCategory = async (req, res, next) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'name is required' });
        }

        const result = await pool.query(
            'INSERT INTO categories (name) VALUES ($1) RETURNING id, name',
            [name.trim()]
        );
        return res.status(201).json({
            status: 201,
            message: 'Category created successfully',
            data: result.rows[0]
        });
    } catch (err) {
        if (err.code === '23505') { // unique_violation
            return res.status(409).json({ message: 'Category already exists' });
        }
        next(err);
    }
};
