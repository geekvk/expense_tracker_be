import pool from '../config/db.js';

export const createExpensesTable = async () => {
    // Reusable trigger function — shared across tables
    await pool.query(`
        CREATE OR REPLACE FUNCTION set_updated_at()
        RETURNS TRIGGER AS $$
        BEGIN
            NEW.updated_at = NOW();
            RETURN NEW;
        END;
        $$ LANGUAGE plpgsql;
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS expenses (
            id             UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
            amount         NUMERIC(10,2) NOT NULL CHECK (amount > 0),
            description    VARCHAR(255),
            category_id    INT           REFERENCES categories(id) ON DELETE SET NULL,
            expense_date   DATE          NOT NULL DEFAULT CURRENT_DATE,
            payment_method VARCHAR(20),
            user_id        UUID          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            created_at     TIMESTAMPTZ   DEFAULT NOW(),
            updated_at     TIMESTAMPTZ   DEFAULT NOW()
        );
    `);

    await pool.query(`
        CREATE OR REPLACE TRIGGER expenses_updated_at
        BEFORE UPDATE ON expenses
        FOR EACH ROW EXECUTE FUNCTION set_updated_at();
    `);

    console.log('Expenses table ready');
};
