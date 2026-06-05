import pool from '../config/db.js';

export const createExpense = async (req, res, next) => {
    try {
        const { amount, description, category_id, expense_date, payment_method } = req.body;
        const userId = req.user.id;

        if (!amount) {
            return res.status(400).json({ message: 'amount is required' });
        }
        if (isNaN(amount) || Number(amount) <= 0) {
            return res.status(400).json({ message: 'amount must be a positive number' });
        }

        if (category_id) {
            const cat = await pool.query('SELECT id FROM categories WHERE id = $1', [category_id]);
            if (cat.rows.length === 0) {
                return res.status(400).json({ message: `Category ${category_id} does not exist` });
            }
        }

        const result = await pool.query(
            `INSERT INTO expenses (amount, description, category_id, expense_date, payment_method, user_id)
             VALUES ($1, $2, $3, COALESCE($4::date, CURRENT_DATE), $5, $6)
             RETURNING id, amount, description, category_id, expense_date, payment_method, created_at`,
            [amount, description ?? null, category_id ?? null, expense_date ?? null, payment_method ?? null, userId]
        );

        return res.status(201).json({
            status: 201,
            message: 'Expense created successfully',
            data: result.rows[0]
        });
    } catch (err) {
        next(err);
    }
};

export const getExpenses = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT e.id, e.amount, e.description, e.expense_date, e.payment_method,
                    e.created_at, e.updated_at,
                    c.id AS category_id, c.name AS category_name
             FROM expenses e
             LEFT JOIN categories c ON c.id = e.category_id
             WHERE e.user_id = $1
             ORDER BY e.expense_date DESC, e.created_at DESC`,
            [req.user.id]
        );

        return res.status(200).json({
            status: 200,
            message: 'Expenses fetched successfully',
            data: result.rows
        });
    } catch (err) {
        next(err);
    }
};

export const getExpense = async (req, res, next) => {
    try {
        const result = await pool.query(
            `SELECT e.id, e.amount, e.description, e.expense_date, e.payment_method,
                    e.created_at, e.updated_at,
                    c.id AS category_id, c.name AS category_name
             FROM expenses e
             LEFT JOIN categories c ON c.id = e.category_id
             WHERE e.id = $1 AND e.user_id = $2`,
            [req.params.id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        return res.status(200).json({
            status: 200,
            message: 'Expense fetched successfully',
            data: result.rows[0]
        });
    } catch (err) {
        next(err);
    }
};

export const updateExpense = async (req, res, next) => {
    try {
        const { amount, description, category_id, expense_date, payment_method } = req.body;

        if (amount !== undefined && (isNaN(amount) || Number(amount) <= 0)) {
            return res.status(400).json({ message: 'amount must be a positive number' });
        }

        if (category_id) {
            const cat = await pool.query('SELECT id FROM categories WHERE id = $1', [category_id]);
            if (cat.rows.length === 0) {
                return res.status(400).json({ message: `Category ${category_id} does not exist` });
            }
        }

        const existing = await pool.query(
            'SELECT id FROM expenses WHERE id = $1 AND user_id = $2',
            [req.params.id, req.user.id]
        );
        if (existing.rows.length === 0) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        const result = await pool.query(
            `UPDATE expenses
             SET amount         = COALESCE($1, amount),
                 description    = COALESCE($2, description),
                 category_id    = COALESCE($3, category_id),
                 expense_date   = COALESCE($4::date, expense_date),
                 payment_method = COALESCE($5, payment_method)
             WHERE id = $6 AND user_id = $7
             RETURNING id, amount, description, category_id, expense_date, payment_method, updated_at`,
            [
                amount ?? null,
                description ?? null,
                category_id ?? null,
                expense_date ?? null,
                payment_method ?? null,
                req.params.id,
                req.user.id
            ]
        );

        return res.status(200).json({
            status: 200,
            message: 'Expense updated successfully',
            data: result.rows[0]
        });
    } catch (err) {
        next(err);
    }
};

export const deleteExpense = async (req, res, next) => {
    try {
        const result = await pool.query(
            'DELETE FROM expenses WHERE id = $1 AND user_id = $2 RETURNING id',
            [req.params.id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        return res.status(200).json({
            status: 200,
            message: 'Expense deleted successfully'
        });
    } catch (err) {
        next(err);
    }
};
