import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, Button, FAB } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { calculateDashboardStats } from '../utils/calculations';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { format } from 'date-fns';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Animated3DCard } from '../components/Animated3DCard';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const DashboardScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { settings, transactions, savings, goals } = useFinance();
  
  const stats = calculateDashboardStats(settings, transactions, savings);

  const activeGoalsCount = goals.filter(g => g.currentSavedAmount < g.targetAmount).length;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        <View style={styles.header}>
          <View>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              Remaining Salary
            </Text>
            <Text variant="displayMedium" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
              ₹{stats.remainingSalary.toLocaleString()}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Daily Budget
            </Text>
            <Text variant="titleLarge" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
              ₹{Math.floor(stats.dailyBudget).toLocaleString()}
            </Text>
          </View>
        </View>

        <View style={styles.grid}>
          <Animated3DCard 
            style={styles.gridItemAnimated}
            frontContent={
              <View style={styles.cardInner}>
                <MaterialCommunityIcons name="cash" size={32} color={theme.colors.onSurfaceVariant} />
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>Salary</Text>
                <Text variant="titleLarge">₹{settings.salary.toLocaleString()}</Text>
              </View>
            }
            backContent={
              <View style={styles.cardInner}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>Tap to flip</Text>
                <Text variant="titleMedium">Setup in Settings</Text>
              </View>
            }
          />

          <Animated3DCard 
            style={styles.gridItemAnimated}
            frontContent={
              <View style={styles.cardInner}>
                <MaterialCommunityIcons name="cash-minus" size={32} color={theme.colors.error} />
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>Expenses</Text>
                <Text variant="titleLarge" style={{ color: theme.colors.error }}>
                  ₹{stats.totalExpenses.toLocaleString()}
                </Text>
              </View>
            }
            backContent={
              <View style={styles.cardInner}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>Tap to flip</Text>
                <Text variant="titleMedium">{stats.spentPercentage.toFixed(1)}% spent</Text>
              </View>
            }
          />

          <Animated3DCard 
            style={styles.gridItemAnimated}
            frontContent={
              <View style={styles.cardInner}>
                <MaterialCommunityIcons name="piggy-bank" size={32} color={theme.colors.success} />
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>Savings</Text>
                <Text variant="titleLarge" style={{ color: theme.colors.success }}>
                  ₹{stats.totalSavings.toLocaleString()}
                </Text>
              </View>
            }
            backContent={
              <View style={styles.cardInner}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>Tap to flip</Text>
                <Text variant="titleMedium">{stats.savingsPercentage.toFixed(1)}% saved</Text>
              </View>
            }
          />
          
          <Animated3DCard 
            style={styles.gridItemAnimated}
            frontContent={
              <View style={styles.cardInner}>
                <MaterialCommunityIcons name="calendar-clock" size={32} color={theme.colors.info} />
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>Days Left</Text>
                <Text variant="titleLarge" style={{ color: theme.colors.info }}>
                  {stats.remainingDays} / {stats.totalDays}
                </Text>
              </View>
            }
            backContent={
              <View style={styles.cardInner}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>Tap to flip</Text>
                <Text variant="titleMedium">Cycle ends soon</Text>
              </View>
            }
          />
        </View>

        <Card style={styles.infoCard}>
          <Card.Content style={styles.infoCardContent}>
            <View>
              <Text variant="titleMedium">Quick Actions</Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {stats.currentCycleTransactions.length} Transactions this cycle
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button mode="contained-tonal" onPress={() => navigation.navigate('Journal')}>
                Journal
              </Button>
              <Button mode="contained-tonal" onPress={() => navigation.navigate('GoalsScreen')}>
                Goals ({activeGoalsCount})
              </Button>
            </View>
          </Card.Content>
        </Card>

      </ScrollView>

      <FAB.Group
        open={false}
        visible
        icon="plus"
        actions={[
          {
            icon: 'piggy-bank',
            label: 'Add Savings',
            onPress: () => navigation.navigate('AddSavings', {}),
          },
          {
            icon: 'cash-minus',
            label: 'Add Expense',
            onPress: () => navigation.navigate('AddExpense', {}),
          },
        ]}
        onStateChange={() => {}}
        onPress={() => {
          if (false) {
            // open
          }
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    padding: 16,
    paddingBottom: 80, // for fab
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  gridItem: {
    width: '48%',
    elevation: 2,
  },
  gridItemAnimated: {
    width: '48%',
    height: 120, // Need fixed height for absolute positioning of back card
  },
  cardInner: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  infoCard: {
    marginBottom: 24,
    elevation: 2,
  },
  infoCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
  }
});
