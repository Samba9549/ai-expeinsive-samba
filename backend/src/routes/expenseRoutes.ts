import { Router, Request, Response } from 'express';
import {
  addExpenseFromInput,
  getAllExpenses,
  deleteExpenseById,
  getExpenseByIdService,
} from '../services/expenseService';

const router = Router();

// POST /api/expenses - Add a new expense from natural language input
router.post('/expenses', async (req: Request, res: Response) => {
  try {
    const { input } = req.body;

    if (!input || typeof input !== 'string' || input.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide expense input text',
      });
    }

    const expense = await addExpenseFromInput(input.trim());

    return res.status(201).json({
      success: true,
      expense,
    });
  } catch (error: any) {
    console.error('Error adding expense:', error);

    return res.status(400).json({
      success: false,
      error: error.message || 'Could not parse expense. Please include an amount.',
    });
  }
});

// GET /api/expenses - Get all expenses
router.get('/expenses', (req: Request, res: Response) => {
  try {
    const expenses = getAllExpenses();

    return res.status(200).json({
      success: true,
      expenses,
    });
  } catch (error: any) {
    console.error('Error fetching expenses:', error);

    return res.status(500).json({
      success: false,
      error: 'Failed to fetch expenses',
    });
  }
});

// DELETE /api/expenses/:id - Delete an expense
router.delete('/expenses/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const numId = parseInt(id, 10);

    if (isNaN(numId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid expense ID',
      });
    }

    // Check if expense exists
    const expense = getExpenseByIdService(numId);
    if (!expense) {
      return res.status(404).json({
        success: false,
        error: 'Expense not found',
      });
    }

    // Delete the expense
    const deleted = deleteExpenseById(numId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Expense not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
    });
  } catch (error: any) {
    console.error('Error deleting expense:', error);

    return res.status(500).json({
      success: false,
      error: 'Failed to delete expense',
    });
  }
});

// Health check endpoint
router.get('/health', (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: 'Server is running',
  });
});

export default router;
