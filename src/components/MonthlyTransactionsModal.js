import React from 'react';
import { View, Text, Modal, TouchableOpacity, FlatList, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatTime, formatDate } from '../utils/formatters';

const MonthlyTransactionsModal = ({ visible, onClose }) => {
  const { entries, selectedDate, isDarkMode, deleteEntry } = useApp();
  const colors = isDarkMode ? require('../theme/colors').darkColors : require('../theme/colors').lightColors;

  const startOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  const endOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);

  const monthlyEntries = entries.filter((entry) => {
    const entryDate = new Date(entry.createdAt);
    return (
      entryDate >= startOfMonth &&
      entryDate <= endOfMonth
    );
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const monthlyIncome = monthlyEntries
    .filter((e) => e.type === 'income')
    .reduce((acc, e) => acc + e.amount, 0);

  const monthlyExpense = monthlyEntries
    .filter((e) => e.type === 'expense')
    .reduce((acc, e) => acc + e.amount, 0);

  const handleDelete = async (id) => {
    await deleteEntry(id);
  };

  const monthYearLabel = selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const renderEntry = ({ item }) => {
    const isIncome = item.type === 'income';
    return (
      <View
        style={[
          styles.entryCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <View style={[styles.entryLeftBorder, { backgroundColor: isIncome ? colors.success : colors.danger }]} />
        <View style={styles.entryContent}>
          <View style={styles.entryLeft}>
            <View
              style={[
                styles.entryIcon,
                { backgroundColor: isIncome ? colors.successBg : colors.dangerBg },
              ]}
            >
              <Ionicons
                name={isIncome ? 'arrow-up' : 'arrow-down'}
                size={18}
                color={isIncome ? colors.success : colors.danger}
              />
            </View>
            <View style={styles.entryDetails}>
              <Text style={[styles.entryNote, { color: colors.text }]}>
                {item.note || (isIncome ? 'Income' : 'Expense')}
              </Text>
              <Text style={[styles.entryMeta, { color: colors.textTertiary }]}>
                {formatDate(item.createdAt)} • {formatTime(item.createdAt)}
              </Text>
            </View>
          </View>
          <View style={styles.entryRight}>
            <Text
              style={[
                styles.entryAmount,
                { color: isIncome ? colors.success : colors.danger },
              ]}
            >
              {isIncome ? '+' : '-'}{formatCurrency(item.amount)}
            </Text>
            <TouchableOpacity
              onPress={() => handleDelete(item.id)}
              style={[styles.entryDelete, { backgroundColor: colors.dangerBg }]}
            >
              <Ionicons name="trash" size={16} color={colors.danger} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: 'rgba(0, 0, 0, 0.5)' }]}>
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          {/* Header */}
          <View style={[styles.header, { borderBottomColor: colors.border }]}>
            <View style={styles.headerLeft}>
              <Ionicons name="calendar" size={22} color={colors.primary} />
              <Text style={[styles.headerTitle, { color: colors.text }]}>{monthYearLabel}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={28} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Summary */}
          <View style={styles.summary}>
            <View style={[styles.summaryCard, { backgroundColor: colors.successBg }]}>
              <View style={styles.summaryRow}>
                <View style={[styles.summaryIcon, { backgroundColor: colors.success }]}>
                  <Ionicons name="arrow-up" size={16} color="#FFFFFF" />
                </View>
                <Text style={[styles.summaryLabel, { color: colors.success }]}>Income</Text>
              </View>
              <Text style={[styles.summaryValue, { color: colors.success }]}>
                +{formatCurrency(monthlyIncome)}
              </Text>
            </View>

            <View style={[styles.summaryCard, { backgroundColor: colors.dangerBg }]}>
              <View style={styles.summaryRow}>
                <View style={[styles.summaryIcon, { backgroundColor: colors.danger }]}>
                  <Ionicons name="arrow-down" size={16} color="#FFFFFF" />
                </View>
                <Text style={[styles.summaryLabel, { color: colors.danger }]}>Expense</Text>
              </View>
              <Text style={[styles.summaryValue, { color: colors.danger }]}>
                {formatCurrency(monthlyExpense)}
              </Text>
            </View>

            <View style={[styles.summaryCard, { backgroundColor: monthlyIncome - monthlyExpense >= 0 ? colors.successBg : colors.dangerBg }]}>
              <View style={styles.summaryRow}>
                <View style={[styles.summaryIcon, { backgroundColor: monthlyIncome - monthlyExpense >= 0 ? colors.success : colors.danger }]}>
                  <Ionicons name="wallet" size={16} color="#FFFFFF" />
                </View>
                <Text style={[styles.summaryLabel, { color: monthlyIncome - monthlyExpense >= 0 ? colors.success : colors.danger }]}>Net</Text>
              </View>
              <Text style={[styles.summaryValue, { color: monthlyIncome - monthlyExpense >= 0 ? colors.success : colors.danger }]}>
                {monthlyIncome - monthlyExpense >= 0 ? '+' : '-'}{formatCurrency(Math.abs(monthlyIncome - monthlyExpense))}
              </Text>
            </View>
          </View>

          {/* Transactions List */}
          <View style={styles.listSection}>
            <View style={styles.listHeader}>
              <Text style={[styles.listTitle, { color: colors.text }]}>Transactions</Text>
              <View style={[styles.countBadge, { backgroundColor: colors.background }]}>
                <Text style={[styles.countText, { color: colors.textSecondary }]}>{monthlyEntries.length}</Text>
              </View>
            </View>

            {monthlyEntries.length === 0 ? (
              <View style={[styles.emptyState, { backgroundColor: colors.surface }]}>
                <View style={[styles.emptyIcon, { backgroundColor: colors.background }]}>
                  <Ionicons name="receipt-outline" size={36} color={colors.textTertiary} />
                </View>
                <Text style={[styles.emptyTitle, { color: colors.text }]}>No transactions</Text>
                <Text style={[styles.emptySubtitle, { color: colors.textTertiary }]}>
                  No transactions for this month
                </Text>
              </View>
            ) : (
              <FlatList
                data={monthlyEntries}
                keyExtractor={(item) => item.id}
                renderItem={renderEntry}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
              />
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  container: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeButton: {
    padding: 4,
  },
  summary: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  summaryIcon: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  listSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  countBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyState: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },
  entryCard: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
    overflow: 'hidden',
  },
  entryLeftBorder: {
    width: 4,
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
  },
  entryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    paddingLeft: 18,
  },
  entryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  entryIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  entryDetails: {
    flex: 1,
  },
  entryNote: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  entryMeta: {
    fontSize: 11,
    fontWeight: '500',
  },
  entryRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  entryAmount: {
    fontSize: 15,
    fontWeight: '700',
  },
  entryDelete: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MonthlyTransactionsModal;
