import React, { createContext, useContext, useState, useEffect } from 'react';
import { saveEntries, loadEntries, saveTheme, loadTheme } from '../utils/storage';
import {
  getStartOfDay,
  getEndOfDay,
  getStartOfMonth,
  getEndOfMonth,
  isSameDay,
} from '../utils/formatters';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [entries, setEntries] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const [loadedEntries, savedTheme] = await Promise.all([
        loadEntries(),
        loadTheme(),
      ]);
      setEntries(loadedEntries);
      setIsDarkMode(savedTheme);
      setLoading(false);
    };
    loadData();
  }, []);

  const addEntry = async (amount, type, note = '') => {
    const newEntry = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      type,
      note,
      createdAt: new Date().toISOString(),
    };
    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    await saveEntries(updatedEntries);
  };

  const deleteEntry = async (id) => {
    const updatedEntries = entries.filter((entry) => entry.id !== id);
    setEntries(updatedEntries);
    await saveEntries(updatedEntries);
  };

  const toggleTheme = async () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    await saveTheme(newTheme);
  };

  const getEntriesForDate = (date) => {
    return entries.filter((entry) => isSameDay(entry.createdAt, date));
  };

  const getEntriesForSelectedDate = () => {
    return getEntriesForDate(selectedDate);
  };

  const getDailyTotal = (date) => {
    const dayEntries = getEntriesForDate(date);
    return dayEntries.reduce((acc, entry) => {
      return entry.type === 'income' ? acc + entry.amount : acc - entry.amount;
    }, 0);
  };

  const getMonthlyTotal = (date) => {
    const startOfMonth = getStartOfMonth(date);
    const endOfMonth = getEndOfMonth(date);
    const monthEntries = entries.filter(
      (entry) => entry.createdAt >= startOfMonth && entry.createdAt <= endOfMonth
    );
    return monthEntries.reduce((acc, entry) => {
      return entry.type === 'income' ? acc + entry.amount : acc - entry.amount;
    }, 0);
  };

  const getDailyIncome = (date) => {
    return getEntriesForDate(date)
      .filter((e) => e.type === 'income')
      .reduce((acc, e) => acc + e.amount, 0);
  };

  const getDailyExpense = (date) => {
    return getEntriesForDate(date)
      .filter((e) => e.type === 'expense')
      .reduce((acc, e) => acc + e.amount, 0);
  };

  const getMonthlyIncome = (date) => {
    const startOfMonth = getStartOfMonth(date);
    const endOfMonth = getEndOfMonth(date);
    return entries
      .filter(
        (e) => e.type === 'income' && e.createdAt >= startOfMonth && e.createdAt <= endOfMonth
      )
      .reduce((acc, e) => acc + e.amount, 0);
  };

  const getMonthlyExpense = (date) => {
    const startOfMonth = getStartOfMonth(date);
    const endOfMonth = getEndOfMonth(date);
    return entries
      .filter(
        (e) => e.type === 'expense' && e.createdAt >= startOfMonth && e.createdAt <= endOfMonth
      )
      .reduce((acc, e) => acc + e.amount, 0);
  };

  const navigateDate = (days) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const goToToday = () => {
    setSelectedDate(new Date());
  };

  const value = {
    entries,
    selectedDate,
    isDarkMode,
    loading,
    addEntry,
    deleteEntry,
    toggleTheme,
    getEntriesForSelectedDate,
    getDailyTotal,
    getMonthlyTotal,
    getDailyIncome,
    getDailyExpense,
    getMonthlyIncome,
    getMonthlyExpense,
    navigateDate,
    goToToday,
    setSelectedDate,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
