export type ExpenseCategory = 
  | 'Food'
  | 'Travel'
  | 'Shopping'
  | 'Rent'
  | 'Bills'
  | 'Entertainment'
  | 'Health'
  | 'Education'
  | 'Investment'
  | 'Family'
  | 'Other';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // ISO string
  notes?: string;
}

export interface Savings {
  id: string;
  amount: number;
  goalId?: string; // Optional: Link to a specific goal
  date: string;
  notes?: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentSavedAmount: number;
  notes?: string;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  notes: string;
}

export type SalaryCycleType = 'custom';

export interface SalaryCycle {
  startDate: number; // 1-31 (Day of month)
  endDate: number;   // 1-31 (Day of month)
}

export interface Settings {
  salary: number;
  salaryCycle: SalaryCycle;
  darkMode: boolean;
}

export interface FinanceContextType {
  settings: Settings;
  transactions: Transaction[];
  savings: Savings[];
  goals: SavingsGoal[];
  journalEntries: JournalEntry[];
  
  // Settings Actions
  updateSettings: (newSettings: Partial<Settings>) => Promise<void>;
  resetData: () => Promise<void>;
  
  // Transaction Actions
  addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
  updateTransaction: (transaction: Transaction) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  
  // Savings Actions
  addSavings: (savings: Omit<Savings, 'id'>) => Promise<void>;
  updateSavings: (savings: Savings) => Promise<void>;
  deleteSavings: (id: string) => Promise<void>;
  
  // Goals Actions
  addGoal: (goal: Omit<SavingsGoal, 'id' | 'currentSavedAmount'>) => Promise<void>;
  updateGoal: (goal: SavingsGoal) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  
  // Journal Actions
  addJournalEntry: (entry: Omit<JournalEntry, 'id'>) => Promise<void>;
  updateJournalEntry: (entry: JournalEntry) => Promise<void>;
  deleteJournalEntry: (id: string) => Promise<void>;
}
