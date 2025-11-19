export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
}

export interface Habit {
  id: string;
  name: string;
  completedDates: string[]; // ISO Date strings YYYY-MM-DD
}

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // ISO Date string YYYY-MM-DD
}

export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}