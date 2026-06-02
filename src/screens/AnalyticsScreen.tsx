import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { PieChart, BarChart, LineChart } from 'react-native-chart-kit';
import { CATEGORY_COLORS } from '../constants/theme';
import { calculateDashboardStats } from '../utils/calculations';

const screenWidth = Dimensions.get('window').width;

export const AnalyticsScreen = () => {
  const theme = useTheme();
  const { settings, transactions, savings } = useFinance();
  
  const stats = calculateDashboardStats(settings, transactions, savings);

  const chartConfig = {
    backgroundGradientFrom: theme.colors.surface,
    backgroundGradientTo: theme.colors.surface,
    color: (opacity = 1) => theme.colors.primary,
    labelColor: (opacity = 1) => theme.colors.onSurfaceVariant,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
  };

  // Pie Chart Data (Category breakdown)
  const categoryMap: Record<string, number> = {};
  stats.currentCycleTransactions.forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  const pieData = Object.keys(categoryMap).map(key => ({
    name: key,
    amount: categoryMap[key],
    color: CATEGORY_COLORS[key] || theme.colors.primary,
    legendFontColor: theme.colors.onSurfaceVariant,
    legendFontSize: 12,
  }));

  // Bar Chart Data (Weekly / Daily Breakdown for current cycle)
  // To keep it simple, let's group by last 6 days
  const last6Days = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (5 - i));
    return d;
  });

  const barDataLabels = last6Days.map(d => `${d.getDate()}/${d.getMonth()+1}`);
  const barDataAmounts = last6Days.map(d => {
    const dayStart = new Date(d.setHours(0,0,0,0)).getTime();
    const dayEnd = new Date(d.setHours(23,59,59,999)).getTime();
    return stats.currentCycleTransactions
      .filter(t => {
        const tTime = new Date(t.date).getTime();
        return tTime >= dayStart && tTime <= dayEnd;
      })
      .reduce((sum, t) => sum + t.amount, 0);
  });

  const barData = {
    labels: barDataLabels,
    datasets: [{ data: barDataAmounts }]
  };

  // Line Chart for Savings (cumulative savings for last 6 days)
  let cumulative = 0;
  const lineDataAmounts = last6Days.map(d => {
    const dayStart = new Date(d.setHours(0,0,0,0)).getTime();
    const dayEnd = new Date(d.setHours(23,59,59,999)).getTime();
    const daySavings = savings
      .filter(s => {
        const sTime = new Date(s.date).getTime();
        return sTime >= dayStart && sTime <= dayEnd;
      })
      .reduce((sum, s) => sum + s.amount, 0);
    cumulative += daySavings;
    return cumulative;
  });

  const lineData = {
    labels: barDataLabels,
    datasets: [{ data: lineDataAmounts }]
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text variant="titleLarge" style={[styles.title, { color: theme.colors.onSurface }]}>Expense Categories</Text>
      {pieData.length > 0 ? (
        <View style={styles.chartContainer}>
          <PieChart
            data={pieData}
            width={screenWidth - 32}
            height={220}
            chartConfig={chartConfig}
            accessor="amount"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute
          />
        </View>
      ) : (
        <Text style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}>No expenses this cycle.</Text>
      )}

      <Text variant="titleLarge" style={[styles.title, { color: theme.colors.onSurface }]}>Spending Trend (Last 6 Days)</Text>
      <View style={styles.chartContainer}>
        <BarChart
          data={barData}
          width={screenWidth - 32}
          height={220}
          yAxisLabel="₹"
          yAxisSuffix=""
          chartConfig={{
            ...chartConfig,
            color: () => theme.colors.error,
          }}
          verticalLabelRotation={30}
          fromZero
        />
      </View>

      <Text variant="titleLarge" style={[styles.title, { color: theme.colors.onSurface }]}>Savings Trend (Last 6 Days)</Text>
      <View style={styles.chartContainer}>
        <LineChart
          data={lineData}
          width={screenWidth - 32}
          height={220}
          yAxisLabel="₹"
          yAxisSuffix=""
          chartConfig={{
            ...chartConfig,
            color: () => theme.colors.success,
          }}
          bezier
          fromZero
        />
      </View>
      
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    marginBottom: 8,
    marginTop: 16,
    fontWeight: 'bold',
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: 16,
    borderRadius: 16,
    padding: 8,
    overflow: 'hidden',
  },
  emptyText: {
    fontStyle: 'italic',
    marginBottom: 16,
  }
});
