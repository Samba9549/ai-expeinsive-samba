import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase } from './database/db';
import expenseRoutes from './routes/expenseRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initializeDatabase();

// Routes
app.use('/api', expenseRoutes);

// Basic health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'AI Expense Tracker Backend API',
    endpoints: {
      health: 'GET /api/health',
      addExpense: 'POST /api/expenses',
      getExpenses: 'GET /api/expenses',
      deleteExpense: 'DELETE /api/expenses/:id',
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
  });
});

// Error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unexpected error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
  console.log(`AI Provider: ${process.env.AI_API_PROVIDER}`);
});
