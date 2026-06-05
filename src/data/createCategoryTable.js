import pool from '../config/db.js';

export const createCategoryTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS categories (
            id   SERIAL PRIMARY KEY,
            name VARCHAR(100) UNIQUE NOT NULL
        );
    `);
    console.log('Categories table ready');
};
