import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, useTheme, SegmentedButtons, Text } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';
import { ExpenseCategory } from '../types';

import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';

type ScreenRouteProp = RouteProp<RootStackParamList, 'AddExpense'>;

export const AddExpenseScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute<ScreenRouteProp>();
  const { addTransaction, updateTransaction } = useFinance();
  
  const editingTransaction = route.params?.transactionToEdit;

  const [title, setTitle] = useState(editingTransaction?.title || '');
  const [amount, setAmount] = useState(editingTransaction?.amount.toString() || '');
  const [category, setCategory] = useState<ExpenseCategory>(editingTransaction?.category || 'Food');
  const [notes, setNotes] = useState(editingTransaction?.notes || '');
  const [date, setDate] = useState(editingTransaction ? new Date(editingTransaction.date) : new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const categories: ExpenseCategory[] = ['Food', 'Travel', 'Shopping', 'Rent', 'Bills', 'Entertainment', 'Health', 'Education', 'Investment', 'Family', 'Other'];

  const handleSave = async () => {
    if (!title || !amount) return;

    const payload = {
      title,
      amount: parseFloat(amount) || 0,
      category,
      date: date.toISOString(),
      notes,
    };

    if (editingTransaction) {
      await updateTransaction({ ...payload, id: editingTransaction.id });
    } else {
      await addTransaction(payload);
    }
    navigation.goBack();
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.form}>
        <TextInput
          label="Expense Title"
          value={title}
          onChangeText={setTitle}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="Amount"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          mode="outlined"
          style={styles.input}
          left={<TextInput.Affix text="₹" />}
        />
        
        <View>
          <TextInput
            label="Date (Future Dates Disabled)"
            value={format(date, 'MMM dd, yyyy')}
            mode="outlined"
            style={styles.input}
            editable={false}
            right={<TextInput.Icon icon="calendar" onPress={() => setShowDatePicker(true)} />}
          />
          {/* Invisible button to make the whole input clickable if desired, but the icon works */}
        </View>
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onDateChange}
            maximumDate={new Date()} // Prevent future dates
          />
        )}

        <Text variant="titleMedium" style={{ marginTop: 16, marginBottom: 8, color: theme.colors.onSurface }}>Category</Text>
        <View style={styles.chipContainer}>
          {categories.map(cat => (
            <Button
              key={cat}
              mode={category === cat ? 'contained' : 'outlined'}
              onPress={() => setCategory(cat)}
              style={styles.chip}
              compact
            >
              {cat}
            </Button>
          ))}
        </View>

        <TextInput
          label="Notes (Optional)"
          value={notes}
          onChangeText={setNotes}
          mode="outlined"
          multiline
          numberOfLines={3}
          style={styles.input}
        />

        <Button mode="contained" onPress={handleSave} style={styles.saveBtn}>
          {editingTransaction ? 'Update Expense' : 'Save Expense'}
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: 16,
  },
  input: {
    marginBottom: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  chip: {
    borderRadius: 20,
  },
  saveBtn: {
    marginTop: 16,
    paddingVertical: 6,
  }
});
