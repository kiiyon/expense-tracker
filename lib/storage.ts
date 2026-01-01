import { Expense } from '@/types/expense';

const STORAGE_KEY = 'expenses';

export const storageService = {
  // 全ての経費を取得
  getExpenses(): Expense[] {
    if (typeof window === 'undefined') return [];

    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];

    try {
      return JSON.parse(data);
    } catch (error) {
      console.error('Failed to parse expenses:', error);
      return [];
    }
  },

  // 経費を保存
  saveExpenses(expenses: Expense[]): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Failed to save expenses:', error);
    }
  },

  // 経費を追加
  addExpense(expense: Omit<Expense, 'id' | 'createdAt'>): Expense {
    const expenses = this.getExpenses();
    const newExpense: Expense = {
      ...expense,
      id: `exp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };

    expenses.push(newExpense);
    this.saveExpenses(expenses);
    return newExpense;
  },

  // 経費を更新
  updateExpense(id: string, updates: Partial<Expense>): Expense | null {
    const expenses = this.getExpenses();
    const index = expenses.findIndex(exp => exp.id === id);

    if (index === -1) return null;

    expenses[index] = { ...expenses[index], ...updates };
    this.saveExpenses(expenses);
    return expenses[index];
  },

  // 経費を削除
  deleteExpense(id: string): boolean {
    const expenses = this.getExpenses();
    const filtered = expenses.filter(exp => exp.id !== id);

    if (filtered.length === expenses.length) return false;

    this.saveExpenses(filtered);
    return true;
  },

  // 特定の月の経費を取得
  getExpensesByMonth(year: number, month: number): Expense[] {
    const expenses = this.getExpenses();
    const monthStr = `${year}-${String(month).padStart(2, '0')}`;

    return expenses.filter(exp => exp.date.startsWith(monthStr));
  },
};
