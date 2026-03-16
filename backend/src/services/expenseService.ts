import {
  Expense,
  ExpenseInput,
  createExpense as dbCreateExpense,
  getAllExpenses as dbGetAllExpenses,
  deleteExpense as dbDeleteExpense,
  getExpenseById,
} from '../database/db';
import { parseExpense } from './aiService';

export async function addExpenseFromInput(input: string): Promise<Expense> {
  // Parse the natural language input using AI
  const parsed = await parseExpense(input);

  // Check if parsing failed
  if (parsed.error || parsed.amount === null) {
    throw new Error(parsed.error || 'Could not parse expense');
  }

  // Create the expense in the database
  const expense: ExpenseInput = {
    amount: parsed.amount,
    currency: parsed.currency,
    category: parsed.category,
    description: parsed.description,
    merchant: parsed.merchant,
    original_input: input,
  };

  return dbCreateExpense(expense);
}

export function getAllExpenses(): Expense[] {
  return dbGetAllExpenses();
}

export function deleteExpenseById(id: number): boolean {
  return dbDeleteExpense(id);
}

export function getExpenseByIdService(id: number): Expense | undefined {
  return getExpenseById(id);
}
