import { Settings, Transaction, Savings, SavingsGoal } from '../types';

export const calculateCycleDates = (settings: Settings) => {
  const now = new Date();
  const currentDay = now.getDate();
  
  const { startDate, endDate } = settings.salaryCycle;
  
  let cycleStart = new Date(now.getFullYear(), now.getMonth(), startDate);
  let cycleEnd = new Date(now.getFullYear(), now.getMonth(), endDate);
  
  // Example: 20th to 20th
  if (startDate >= endDate) {
    if (currentDay >= startDate) {
      // We are in the current month's cycle going into next month
      cycleEnd = new Date(now.getFullYear(), now.getMonth() + 1, endDate);
    } else {
      // We are in the previous month's cycle ending this month
      cycleStart = new Date(now.getFullYear(), now.getMonth() - 1, startDate);
    }
  }

  // Calculate days
  const msPerDay = 1000 * 60 * 60 * 24;
  const totalDays = Math.round((cycleEnd.getTime() - cycleStart.getTime()) / msPerDay);
  const daysPassed = Math.round((now.getTime() - cycleStart.getTime()) / msPerDay);
  const remainingDays = Math.max(0, totalDays - daysPassed);

  return {
    cycleStart,
    cycleEnd,
    totalDays,
    remainingDays,
    daysPassed
  };
};

export const calculateDashboardStats = (
  settings: Settings,
  transactions: Transaction[],
  savings: Savings[]
) => {
  const { cycleStart, cycleEnd, remainingDays, totalDays } = calculateCycleDates(settings);
  
  // Filter for current cycle
  const currentCycleTransactions = transactions.filter(t => {
    const d = new Date(t.date).getTime();
    return d >= cycleStart.getTime() && d <= cycleEnd.getTime();
  });

  const currentCycleSavings = savings.filter(s => {
    const d = new Date(s.date).getTime();
    return d >= cycleStart.getTime() && d <= cycleEnd.getTime();
  });

  const totalExpenses = currentCycleTransactions.reduce((acc, curr) => acc + curr.amount, 0);
  const totalSavings = currentCycleSavings.reduce((acc, curr) => acc + curr.amount, 0);
  
  const remainingSalary = settings.salary - totalExpenses - totalSavings;
  const dailyBudget = remainingDays > 0 ? remainingSalary / remainingDays : 0;
  
  const spentPercentage = settings.salary > 0 ? (totalExpenses / settings.salary) * 100 : 0;
  const savingsPercentage = settings.salary > 0 ? (totalSavings / settings.salary) * 100 : 0;

  return {
    totalExpenses,
    totalSavings,
    remainingSalary,
    dailyBudget,
    spentPercentage,
    savingsPercentage,
    remainingDays,
    totalDays,
    currentCycleTransactions,
  };
};
