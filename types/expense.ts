export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD format
  note: string;
  createdAt: string; // ISO 8601 format
}

export const CATEGORIES = [
  '交通費',
  '食費',
  '会議費',
  '備品',
  '通信費',
  '書籍',
  'その他',
] as const;

export type Category = typeof CATEGORIES[number];
