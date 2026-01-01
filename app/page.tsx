'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';
import { storageService } from '@/lib/storage';
import ExpenseList from '@/components/ExpenseList';
import ExpenseForm from '@/components/ExpenseForm';
import MonthSelector from '@/components/MonthSelector';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);

  // 初期ロード
  useEffect(() => {
    loadExpenses();
  }, [selectedYear, selectedMonth]);

  const loadExpenses = () => {
    const allExpenses = storageService.getExpensesByMonth(selectedYear, selectedMonth);
    // 日付順にソート（新しい順）
    allExpenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setExpenses(allExpenses);
  };

  const handleAddExpense = (expense: Omit<Expense, 'id' | 'createdAt'>) => {
    storageService.addExpense(expense);
    loadExpenses();
    setIsFormOpen(false);
  };

  const handleUpdateExpense = (id: string, updates: Partial<Expense>) => {
    storageService.updateExpense(id, updates);
    loadExpenses();
    setEditingExpense(null);
    setIsFormOpen(false);
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm('この経費を削除しますか？')) {
      storageService.deleteExpense(id);
      loadExpenses();
    }
  };

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* ヘッダー */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">クイック経費メモ</h1>
          <p className="text-gray-600">経費をサッと記録して、簡単に管理</p>
        </div>

        {/* 月選択と合計金額 */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <MonthSelector
            year={selectedYear}
            month={selectedMonth}
            onYearChange={setSelectedYear}
            onMonthChange={setSelectedMonth}
          />
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium text-gray-700">合計金額</span>
              <span className="text-2xl font-bold text-blue-600">
                ¥{totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* 経費リスト */}
        <ExpenseList
          expenses={expenses}
          onEdit={handleEditClick}
          onDelete={handleDeleteExpense}
        />

        {/* 追加ボタン */}
        <button
          onClick={() => {
            setEditingExpense(null);
            setIsFormOpen(true);
          }}
          className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center text-3xl"
        >
          +
        </button>

        {/* フォームモーダル */}
        {isFormOpen && (
          <ExpenseForm
            expense={editingExpense}
            onSave={(expense) => {
              if (editingExpense) {
                handleUpdateExpense(editingExpense.id, expense);
              } else {
                handleAddExpense(expense);
              }
            }}
            onCancel={() => {
              setIsFormOpen(false);
              setEditingExpense(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
