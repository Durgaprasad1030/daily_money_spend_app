import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import EntryCard from './EntryCard';

const EntryList = () => {
  const { getEntriesForSelectedDate, deleteEntry, isDarkMode } = useApp();
  const colors = isDarkMode ? require('../theme/colors').darkColors : require('../theme/colors').lightColors;

  const entries = getEntriesForSelectedDate();

  const handleDelete = async (id) => {
    await deleteEntry(id);
  };

  if (entries.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.surface }]}>
        <View style={styles.emptyContainer}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.background }]}>
            <Ionicons name="receipt-outline" size={40} color={colors.textTertiary} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No transactions</Text>
          <Text style={[styles.emptySubtitle, { color: colors.textTertiary }]}>
            Add your first transaction for this day
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.listHeader}>
        <Text style={[styles.listTitle, { color: colors.text }]}>Transactions</Text>
        <View style={[styles.countBadge, { backgroundColor: colors.background }]}>
          <Text style={[styles.countText, { color: colors.textSecondary }]}>{entries.length}</Text>
        </View>
      </View>
      <View style={styles.listContent}>
        {entries.map((item) => (
          <EntryCard key={item.id} entry={item} onDelete={handleDelete} isDarkMode={isDarkMode} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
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
    padding: 16,
    paddingTop: 0,
    paddingBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default EntryList;
