import pool from '../config/db.js';

export const createUserTable = async () => {
    const query = `
        CREATE TABLE IF NOT EXISTS users (
            id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            username    VARCHAR(100)  NOT NULL,
            email       VARCHAR(255)  UNIQUE NOT NULL,
            password_hash VARCHAR(255) NOT NULL,
            role        VARCHAR(50)   NOT NULL DEFAULT 'user',
            department  VARCHAR(100),
            access_level INTEGER      NOT NULL DEFAULT 1,
            created_at  TIMESTAMPTZ   DEFAULT NOW(),
            updated_at  TIMESTAMPTZ   DEFAULT NOW()
        );
    `;
    await pool.query(query);
    console.log('Users table ready');
};
