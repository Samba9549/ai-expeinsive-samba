import Database from 'better-sqlite3';
import path from 'path';

export interface Expense {
  id: number;
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
  original_input: string;
  created_at: string;
}

export interface ExpenseInput {
  amount: number;
  currency: string;
  category: string;
  description: string;
  merchant: string | null;
  original_input: string;
}

const DB_PATH = path.join(__dirname, '../../data/expenses.db');

let db: Database.Database;

export function initializeDatabase(): void {
  db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');

  // Create expenses table if it doesn't exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount DECIMAL(10, 2) NOT NULL,
      currency VARCHAR(3) NOT NULL DEFAULT 'INR',
      category VARCHAR(50) NOT NULL,
      description TEXT NOT NULL,
      merchant VARCHAR(100),
      original_input TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log('Database initialized at:', DB_PATH);
}

export function getDatabase(): Database.Database {
  if (!db) {
    throw new Error('Database not initialized. Call initializeDatabase() first.');
  }
  return db;
}

export function createExpense(expense: ExpenseInput): Expense {
  const stmt = db.prepare(`
    INSERT INTO expenses (amount, currency, category, description, merchant, original_input)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    expense.amount,
    expense.currency,
    expense.category,
    expense.description,
    expense.merchant,
    expense.original_input
  );

  // Retrieve and return the created expense
  const getStmt = db.prepare('SELECT * FROM expenses WHERE id = ?');
  const created = getStmt.get(result.lastInsertRowid) as Expense;
  return created;
}

export function getAllExpenses(): Expense[] {
  const stmt = db.prepare(`
    SELECT * FROM expenses 
    ORDER BY created_at DESC
  `);

  return stmt.all() as Expense[];
}

export function deleteExpense(id: number): boolean {
  const stmt = db.prepare('DELETE FROM expenses WHERE id = ?');
  const result = stmt.run(id);

  return result.changes > 0;
}

export function getExpenseById(id: number): Expense | undefined {
  const stmt = db.prepare('SELECT * FROM expenses WHERE id = ?');
  return stmt.get(id) as Expense | undefined;
}
