import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const EntryForm = () => {
  const { addEntry, isDarkMode } = useApp();
  const colors = isDarkMode ? require('../theme/colors').darkColors : require('../theme/colors').lightColors;

  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [type, setType] = useState('expense');

  const handleSubmit = async () => {
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount greater than 0');
      return;
    }

    await addEntry(parsedAmount, type, note);
    setAmount('');
    setNote('');
  };

  const isIncome = type === 'income';
  const activeColor = isIncome ? colors.success : colors.danger;

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <Text style={[styles.title, { color: colors.text }]}>Add Transaction</Text>

      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            {
              backgroundColor: isIncome ? colors.success : colors.background,
              borderColor: isIncome ? colors.success : colors.border,
            },
          ]}
          onPress={() => setType('income')}
        >
          <View style={[styles.typeIcon, { backgroundColor: isIncome ? '#FFFFFF' : colors.success + '20' }]}>
            <Ionicons
              name="arrow-up"
              size={18}
              color={isIncome ? colors.success : colors.success}
            />
          </View>
          <Text
            style={[
              styles.typeButtonText,
              { color: isIncome ? colors.surface : colors.text },
            ]}
          >
            Income
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.typeButton,
            {
              backgroundColor: !isIncome ? colors.danger : colors.background,
              borderColor: !isIncome ? colors.danger : colors.border,
            },
          ]}
          onPress={() => setType('expense')}
        >
          <View style={[styles.typeIcon, { backgroundColor: !isIncome ? '#FFFFFF' : colors.danger + '20' }]}>
            <Ionicons
              name="arrow-down"
              size={18}
              color={!isIncome ? colors.danger : colors.danger}
            />
          </View>
          <Text
            style={[
              styles.typeButtonText,
              { color: !isIncome ? colors.surface : colors.text },
            ]}
          >
            Expense
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.inputWrapper, { backgroundColor: colors.background, borderColor: colors.border }]}>
        <Ionicons name="cash-outline" size={22} color={colors.textSecondary} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder="Amount"
          placeholderTextColor={colors.textTertiary}
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          returnKeyType="next"
        />
      </View>

      <View style={[styles.inputWrapper, { backgroundColor: colors.background, borderColor: colors.border }]}>
        <Ionicons name="document-text-outline" size={22} color={colors.textSecondary} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder="Note (optional)"
          placeholderTextColor={colors.textTertiary}
          value={note}
          onChangeText={setNote}
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
        />
      </View>

      <TouchableOpacity
        style={[styles.submitButton, { backgroundColor: activeColor }]}
        onPress={handleSubmit}
      >
        <Ionicons name="add-circle" size={24} color="#FFFFFF" />
        <Text style={styles.submitButtonText}>
          Add {isIncome ? 'Income' : 'Expense'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 2,
    gap: 10,
  },
  typeIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    height: 56,
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
    fontWeight: '500',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 10,
    marginTop: 4,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default EntryForm;
