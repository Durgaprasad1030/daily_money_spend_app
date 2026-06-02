import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { 
  Settings, Transaction, Savings, SavingsGoal, JournalEntry, FinanceContextType
} from '../types';
import { StorageService, STORAGE_KEYS, generateId } from '../services/StorageService';

export const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<Settings>({ salary: 0, salaryCycle: { startDate: 1, endDate: 31 }, darkMode: true });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savings, setSavings] = useState<Savings[]>([]);
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const [stg, trns, svs, gls, jnl] = await Promise.all([
      StorageService.getSettings(),
      StorageService.getData<Transaction>(STORAGE_KEYS.TRANSACTIONS),
      StorageService.getData<Savings>(STORAGE_KEYS.SAVINGS),
      StorageService.getData<SavingsGoal>(STORAGE_KEYS.GOALS),
      StorageService.getData<JournalEntry>(STORAGE_KEYS.JOURNAL),
    ]);
    
    setSettings(stg);
    setTransactions(trns);
    setSavings(svs);
    setGoals(gls);
    setJournalEntries(jnl);
    setIsLoading(false);
  };

  const updateSettings = async (newSettings: Partial<Settings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    await StorageService.saveSettings(updated);
  };

  const resetData = async () => {
    await StorageService.resetAll();
    await loadData(); // Reload defaults
  };

  const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: generateId() };
    const updated = [newTransaction, ...transactions];
    setTransactions(updated);
    await StorageService.saveData(STORAGE_KEYS.TRANSACTIONS, updated);
  };

  const updateTransaction = async (transaction: Transaction) => {
    const updated = transactions.map(t => t.id === transaction.id ? transaction : t);
    setTransactions(updated);
    await StorageService.saveData(STORAGE_KEYS.TRANSACTIONS, updated);
  };

  const deleteTransaction = async (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    await StorageService.saveData(STORAGE_KEYS.TRANSACTIONS, updated);
  };

  const addSavings = async (saving: Omit<Savings, 'id'>) => {
    const newSaving = { ...saving, id: generateId() };
    const updated = [newSaving, ...savings];
    
    // Update goal if applicable
    if (saving.goalId) {
      const updatedGoals = goals.map(g => {
        if (g.id === saving.goalId) {
          return { ...g, currentSavedAmount: g.currentSavedAmount + saving.amount };
        }
        return g;
      });
      setGoals(updatedGoals);
      await StorageService.saveData(STORAGE_KEYS.GOALS, updatedGoals);
    }
    
    setSavings(updated);
    await StorageService.saveData(STORAGE_KEYS.SAVINGS, updated);
  };

  const updateSavings = async (saving: Savings) => {
    // Handling goal difference is complex here, for simplicity we update directly
    const oldSaving = savings.find(s => s.id === saving.id);
    const updated = savings.map(s => s.id === saving.id ? saving : s);
    
    if (oldSaving && oldSaving.goalId === saving.goalId && saving.goalId) {
        const diff = saving.amount - oldSaving.amount;
        const updatedGoals = goals.map(g => g.id === saving.goalId ? { ...g, currentSavedAmount: g.currentSavedAmount + diff } : g);
        setGoals(updatedGoals);
        await StorageService.saveData(STORAGE_KEYS.GOALS, updatedGoals);
    }

    setSavings(updated);
    await StorageService.saveData(STORAGE_KEYS.SAVINGS, updated);
  };

  const deleteSavings = async (id: string) => {
    const oldSaving = savings.find(s => s.id === id);
    if (oldSaving && oldSaving.goalId) {
       const updatedGoals = goals.map(g => g.id === oldSaving.goalId ? { ...g, currentSavedAmount: g.currentSavedAmount - oldSaving.amount } : g);
       setGoals(updatedGoals);
       await StorageService.saveData(STORAGE_KEYS.GOALS, updatedGoals);
    }

    const updated = savings.filter(s => s.id !== id);
    setSavings(updated);
    await StorageService.saveData(STORAGE_KEYS.SAVINGS, updated);
  };

  const addGoal = async (goal: Omit<SavingsGoal, 'id' | 'currentSavedAmount'>) => {
    const newGoal = { ...goal, id: generateId(), currentSavedAmount: 0 };
    const updated = [newGoal, ...goals];
    setGoals(updated);
    await StorageService.saveData(STORAGE_KEYS.GOALS, updated);
  };

  const updateGoal = async (goal: SavingsGoal) => {
    const updated = goals.map(g => g.id === goal.id ? goal : g);
    setGoals(updated);
    await StorageService.saveData(STORAGE_KEYS.GOALS, updated);
  };

  const deleteGoal = async (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated);
    await StorageService.saveData(STORAGE_KEYS.GOALS, updated);
  };

  const addJournalEntry = async (entry: Omit<JournalEntry, 'id'>) => {
    const newEntry = { ...entry, id: generateId() };
    const updated = [newEntry, ...journalEntries];
    setJournalEntries(updated);
    await StorageService.saveData(STORAGE_KEYS.JOURNAL, updated);
  };

  const updateJournalEntry = async (entry: JournalEntry) => {
    const updated = journalEntries.map(e => e.id === entry.id ? entry : e);
    setJournalEntries(updated);
    await StorageService.saveData(STORAGE_KEYS.JOURNAL, updated);
  };

  const deleteJournalEntry = async (id: string) => {
    const updated = journalEntries.filter(e => e.id !== id);
    setJournalEntries(updated);
    await StorageService.saveData(STORAGE_KEYS.JOURNAL, updated);
  };

  return (
    <FinanceContext.Provider value={{
      settings,
      transactions,
      savings,
      goals,
      journalEntries,
      updateSettings,
      resetData,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addSavings,
      updateSavings,
      deleteSavings,
      addGoal,
      updateGoal,
      deleteGoal,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
    }}>
      {!isLoading && children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
