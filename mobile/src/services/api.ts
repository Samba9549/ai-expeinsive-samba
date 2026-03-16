import { Expense } from '../types/expense';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';

export async function addExpense(input: string): Promise<Expense> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(`${API_BASE_URL}/api/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to add expense');
    return data.expense;
  } catch (err: any) {
    throw new Error(err.message || 'Failed to add expense');
  }
}

export async function getExpenses(): Promise<Expense[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(`${API_BASE_URL}/api/expenses`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch expenses');
    return data.expenses;
  } catch (err: any) {
    throw new Error(err.message || 'Failed to fetch expenses');
  }
}

export async function deleteExpense(id: number): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(`${API_BASE_URL}/api/expenses/${id}`, {
      method: 'DELETE',
      signal: controller.signal,
    });
    clearTimeout(timeout);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete expense');
  } catch (err: any) {
    throw new Error(err.message || 'Failed to delete expense');
  }
}
