import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, useTheme, Card, Divider } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { calculateDashboardStats } from '../utils/calculations';

export const ReportsScreen = () => {
  const theme = useTheme();
  const { settings, transactions, savings, goals } = useFinance();
  
  const stats = calculateDashboardStats(settings, transactions, savings);

  const categoryTotals: Record<string, number> = {};
  stats.currentCycleTransactions.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const categories = Object.keys(categoryTotals);
  
  const highestExpenseCategory = categories.length > 0 
    ? categories.reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b) 
    : 'None';
    
  const lowestExpenseCategory = categories.length > 0 
    ? categories.reduce((a, b) => categoryTotals[a] < categoryTotals[b] ? a : b) 
    : 'None';

  const mostUsedCategory = categories.length > 0 
    ? categories.reduce((a, b) => {
        const countA = stats.currentCycleTransactions.filter(t => t.category === a).length;
        const countB = stats.currentCycleTransactions.filter(t => t.category === b).length;
        return countA > countB ? a : b;
      })
    : 'None';

  const dailyAvgSpending = stats.daysPassed > 0 ? stats.totalExpenses / stats.daysPassed : stats.totalExpenses;
  const dailyAvgSaving = stats.daysPassed > 0 ? stats.totalSavings / stats.daysPassed : stats.totalSavings;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge" style={{ color: theme.colors.primary, marginBottom: 16 }}>
            Current Cycle Report
          </Text>

          <View style={styles.row}>
            <Text variant="bodyLarge">Monthly Salary</Text>
            <Text variant="titleMedium">₹{settings.salary.toLocaleString()}</Text>
          </View>
          <Divider style={styles.divider} />

          <View style={styles.row}>
            <Text variant="bodyLarge">Total Expenses</Text>
            <Text variant="titleMedium" style={{ color: theme.colors.error }}>
              ₹{stats.totalExpenses.toLocaleString()}
            </Text>
          </View>
          <Divider style={styles.divider} />

          <View style={styles.row}>
            <Text variant="bodyLarge">Total Savings</Text>
            <Text variant="titleMedium" style={{ color: theme.colors.success }}>
              ₹{stats.totalSavings.toLocaleString()}
            </Text>
          </View>
          <Divider style={styles.divider} />

          <View style={styles.row}>
            <Text variant="bodyLarge">Remaining Salary</Text>
            <Text variant="titleMedium">₹{stats.remainingSalary.toLocaleString()}</Text>
          </View>
          <Divider style={styles.divider} />

          <Text variant="titleMedium" style={{ marginTop: 16, marginBottom: 8, color: theme.colors.onSurfaceVariant }}>
            Averages & Insights
          </Text>

          <View style={styles.row}>
            <Text variant="bodyLarge">Number of Transactions</Text>
            <Text variant="titleMedium">{stats.currentCycleTransactions.length}</Text>
          </View>
          
          <View style={styles.row}>
            <Text variant="bodyLarge">Daily Average Spending</Text>
            <Text variant="titleMedium">₹{dailyAvgSpending.toFixed(2)}</Text>
          </View>

          <View style={styles.row}>
            <Text variant="bodyLarge">Daily Average Saving</Text>
            <Text variant="titleMedium">₹{dailyAvgSaving.toFixed(2)}</Text>
          </View>
          
          <View style={styles.row}>
            <Text variant="bodyLarge">Highest Expense Category</Text>
            <Text variant="titleMedium">{highestExpenseCategory}</Text>
          </View>
          
          <View style={styles.row}>
            <Text variant="bodyLarge">Lowest Expense Category</Text>
            <Text variant="titleMedium">{lowestExpenseCategory}</Text>
          </View>

          <View style={styles.row}>
            <Text variant="bodyLarge">Most Frequent Category</Text>
            <Text variant="titleMedium">{mostUsedCategory}</Text>
          </View>

        </Card.Content>
      </Card>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    elevation: 2,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  divider: {
    marginVertical: 4,
  }
});
