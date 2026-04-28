import { useMemo } from 'react';
import { useApp } from '../context/AppContext';

export const useEntries = () => {
  const {
    entries,
    selectedDate,
    isDarkMode,
    getEntriesForSelectedDate,
    getDailyTotal,
    getDailyIncome,
    getDailyExpense,
    getMonthlyIncome,
    getMonthlyExpense,
  } = useApp();

  const today = new Date();

  const dailyEntries = useMemo(() => getEntriesForSelectedDate(), [entries, selectedDate]);
  const dailyTotal = useMemo(() => getDailyTotal(selectedDate), [entries, selectedDate]);
  const dailyIncome = useMemo(() => getDailyIncome(selectedDate), [entries, selectedDate]);
  const dailyExpense = useMemo(() => getDailyExpense(selectedDate), [entries, selectedDate]);

  // Monthly calculations use selected date
  const monthlyIncome = useMemo(() => getMonthlyIncome(selectedDate), [entries, selectedDate]);
  const monthlyExpense = useMemo(() => getMonthlyExpense(selectedDate), [entries, selectedDate]);
  const monthlyTotal = useMemo(() => monthlyIncome - monthlyExpense, [monthlyIncome, monthlyExpense]);

  return {
    dailyEntries,
    dailyTotal,
    monthlyTotal,
    dailyIncome,
    dailyExpense,
    monthlyIncome,
    monthlyExpense,
    isDarkMode,
  };
};
