import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEntries } from '../hooks/useEntries';
import { formatCurrency } from '../utils/formatters';
import MonthlyTransactionsModal from './MonthlyTransactionsModal';

const SummaryCard = () => {
  const {
    dailyTotal,
    monthlyTotal,
    dailyIncome,
    dailyExpense,
    monthlyIncome,
    monthlyExpense,
    isDarkMode
  } = useEntries();
  const colors = isDarkMode ? require('../theme/colors').darkColors : require('../theme/colors').lightColors;
  const [showMonthlyModal, setShowMonthlyModal] = useState(false);

  const dailyNet = dailyIncome - dailyExpense;
  const monthlyNet = monthlyIncome - monthlyExpense;

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      {/* Daily Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="today" size={18} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Today</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: colors.background }]}>
            <Text style={[styles.badgeText, { color: colors.textSecondary }]}>Daily</Text>
          </View>
        </View>

        <View style={styles.totalContainer}>
          <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Net Balance</Text>
          <Text
            style={[
              styles.totalAmount,
              {
                color: dailyNet >= 0 ? colors.success : colors.danger,
                textShadowColor: dailyNet >= 0 ? colors.success + '40' : colors.danger + '40',
              },
            ]}
          >
            {dailyNet >= 0 ? '+' : ''}{formatCurrency(dailyNet)}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: colors.successBg }]}>
            <View style={styles.statIconRow}>
              <View style={[styles.statIcon, { backgroundColor: colors.success }]}>
                <Ionicons name="arrow-up" size={14} color="#FFFFFF" />
              </View>
              <Text style={[styles.statLabel, { color: colors.success }]}>Income</Text>
            </View>
            <Text style={[styles.statValue, { color: colors.success }]}>
              +{formatCurrency(dailyIncome)}
            </Text>
          </View>

          <View style={[styles.statBox, { backgroundColor: colors.dangerBg }]}>
            <View style={styles.statIconRow}>
              <View style={[styles.statIcon, { backgroundColor: colors.danger }]}>
                <Ionicons name="arrow-down" size={14} color="#FFFFFF" />
              </View>
              <Text style={[styles.statLabel, { color: colors.danger }]}>Expense</Text>
            </View>
            <Text style={[styles.statValue, { color: colors.danger }]}>
              {formatCurrency(dailyExpense)}
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      {/* Monthly Section */}
      <TouchableOpacity style={styles.section} onPress={() => setShowMonthlyModal(true)} activeOpacity={0.7}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Ionicons name="calendar" size={18} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Monthly</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: colors.background }]}>
            <Text style={[styles.badgeText, { color: colors.textSecondary }]}>Monthly</Text>
          </View>
        </View>

        <View style={styles.totalContainer}>
          <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Net Balance</Text>
          <Text
            style={[
              styles.totalAmount,
              {
                color: monthlyNet >= 0 ? colors.success : colors.danger,
                textShadowColor: monthlyNet >= 0 ? colors.success + '40' : colors.danger + '40',
              },
            ]}
          >
            {monthlyNet >= 0 ? '+' : ''}{formatCurrency(monthlyNet)}
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: colors.successBg }]}>
            <View style={styles.statIconRow}>
              <View style={[styles.statIcon, { backgroundColor: colors.success }]}>
                <Ionicons name="arrow-up" size={14} color="#FFFFFF" />
              </View>
              <Text style={[styles.statLabel, { color: colors.success }]}>Income</Text>
            </View>
            <Text style={[styles.statValue, { color: colors.success }]}>
              +{formatCurrency(monthlyIncome)}
            </Text>
          </View>

          <View style={[styles.statBox, { backgroundColor: colors.dangerBg }]}>
            <View style={styles.statIconRow}>
              <View style={[styles.statIcon, { backgroundColor: colors.danger }]}>
                <Ionicons name="arrow-down" size={14} color="#FFFFFF" />
              </View>
              <Text style={[styles.statLabel, { color: colors.danger }]}>Expense</Text>
            </View>
            <Text style={[styles.statValue, { color: colors.danger }]}>
              {formatCurrency(monthlyExpense)}
            </Text>
          </View>
        </View>

        <View style={[styles.chevronContainer, { backgroundColor: colors.background }]}>
          <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
        </View>
      </TouchableOpacity>

      <MonthlyTransactionsModal visible={showMonthlyModal} onClose={() => setShowMonthlyModal(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  totalContainer: {
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
  },
  statIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  statIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginHorizontal: 20,
  },
  chevronContainer: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SummaryCard;
