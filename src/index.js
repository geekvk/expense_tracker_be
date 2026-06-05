import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PORT } from './config/env.js';
import projectRoutes from './routes/projectRoute.js';
import authRoutes from './routes/authRoute.js';
import adminRoutes from './routes/adminRoute.js';
import expenseRoutes from './routes/expenseRoute.js';
import categoryRoutes from './routes/categoryRoute.js';
import errorHandler from './middleware/errorHandler.js';
import { createUserTable } from './data/createUserTable.js';
import { createCategoryTable } from './data/createCategoryTable.js';
import { createExpensesTable } from './data/createExpensesTable.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/expenses", expenseRoutes);
app.use("/api/v1/categories", categoryRoutes);

// error handling middleware
app.use(errorHandler);

Promise.resolve()
    .then(() => createUserTable())
    .then(() => createCategoryTable())
    .then(() => createExpensesTable())
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    });
