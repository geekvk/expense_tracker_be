import pool from '../config/db.js';

export const getUsers = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT id, username, email, role, created_at AS "createdAt"
             FROM users
             ORDER BY created_at DESC`
        );
        return res.status(200).json({
            status: 200,
            message: 'Users fetched successfully',
            data: result.rows
        });
    } catch (err) {
        next(err);
    }
};

export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (id === req.user.id) {
            return res.status(400).json({ message: 'You cannot delete your own account' });
        }

        const result = await pool.query(
            `DELETE FROM users WHERE id = $1 RETURNING id, username, email`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        return res.status(200).json({
            status: 200,
            message: 'User deleted successfully',
            data: result.rows[0]
        });
    } catch (err) {
        next(err);
    }
};
