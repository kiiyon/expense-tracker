import { Expense } from '@/types/expense';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <p className="text-gray-500 text-lg">まだ経費が登録されていません</p>
        <p className="text-gray-400 text-sm mt-2">右下の + ボタンから追加してください</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm text-gray-500">
                  {new Date(expense.date).toLocaleDateString('ja-JP', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
                <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                  {expense.category}
                </span>
              </div>
              {expense.note && (
                <p className="text-gray-700 mb-2">{expense.note}</p>
              )}
              <div className="text-2xl font-bold text-gray-900">
                ¥{expense.amount.toLocaleString()}
              </div>
            </div>
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => onEdit(expense)}
                className="px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors"
              >
                編集
              </button>
              <button
                onClick={() => onDelete(expense.id)}
                className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition-colors"
              >
                削除
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
