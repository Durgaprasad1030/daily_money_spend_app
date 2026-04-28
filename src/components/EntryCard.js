import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency, formatTime } from '../utils/formatters';

const EntryCard = ({ entry, onDelete, isDarkMode }) => {
  const colors = isDarkMode ? require('../theme/colors').darkColors : require('../theme/colors').lightColors;
  const isIncome = entry.type === 'income';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          shadowColor: colors.cardShadow,
        },
      ]}
    >
      <View style={[styles.leftBorder, { backgroundColor: isIncome ? colors.success : colors.danger }]} />

      <View style={styles.content}>
        <View style={styles.leftContent}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: isIncome ? colors.successBg : colors.dangerBg },
            ]}
          >
            <Ionicons
              name={isIncome ? 'arrow-up' : 'arrow-down'}
              size={20}
              color={isIncome ? colors.success : colors.danger}
            />
          </View>
          <View style={styles.details}>
            <Text style={[styles.note, { color: colors.text }]}>
              {entry.note || (isIncome ? 'Income' : 'Expense')}
            </Text>
            <Text style={[styles.time, { color: colors.textTertiary }]}>
              {formatTime(entry.createdAt)}
            </Text>
          </View>
        </View>

        <View style={styles.rightContent}>
          <Text
            style={[
              styles.amount,
              { color: isIncome ? colors.success : colors.danger },
            ]}
          >
            {isIncome ? '+' : '-'}{formatCurrency(entry.amount)}
          </Text>
          <TouchableOpacity
            onPress={() => onDelete(entry.id)}
            style={[styles.deleteButton, { backgroundColor: colors.dangerBg }]}
          >
            <Ionicons name="trash" size={18} color={colors.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    overflow: 'hidden',
  },
  leftBorder: {
    width: 4,
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingLeft: 20,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  details: {
    flex: 1,
  },
  note: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 3,
  },
  time: {
    fontSize: 12,
    fontWeight: '500',
  },
  rightContent: {
    alignItems: 'flex-end',
    gap: 8,
  },
  amount: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default EntryCard;
