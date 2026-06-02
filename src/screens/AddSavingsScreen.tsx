import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, useTheme, Text, Menu, Divider } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';

import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';

type ScreenRouteProp = RouteProp<RootStackParamList, 'AddSavings'>;

export const AddSavingsScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute<ScreenRouteProp>();
  const { addSavings, updateSavings, goals } = useFinance();
  
  const editingSavings = route.params?.savingsToEdit;

  const [amount, setAmount] = useState(editingSavings?.amount.toString() || '');
  const [notes, setNotes] = useState(editingSavings?.notes || '');
  const [goalId, setGoalId] = useState<string | undefined>(editingSavings?.goalId);
  const [menuVisible, setMenuVisible] = useState(false);
  const [date, setDate] = useState(editingSavings ? new Date(editingSavings.date) : new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const selectedGoal = goals.find(g => g.id === goalId);

  const handleSave = async () => {
    if (!amount) return;

    const payload = {
      amount: parseFloat(amount) || 0,
      goalId,
      date: date.toISOString(),
      notes,
    };

    if (editingSavings) {
      await updateSavings({ ...payload, id: editingSavings.id });
    } else {
      await addSavings(payload);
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
          label="Amount Saved"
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

        <View style={styles.input}>
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <Button 
                mode="outlined" 
                onPress={() => setMenuVisible(true)}
                style={styles.goalBtn}
              >
                {selectedGoal ? `Goal: ${selectedGoal.name}` : 'Select a Goal (Optional)'}
              </Button>
            }
          >
            <Menu.Item onPress={() => { setGoalId(undefined); setMenuVisible(false); }} title="None" />
            <Divider />
            {goals.map(goal => (
              <Menu.Item 
                key={goal.id}
                onPress={() => { setGoalId(goal.id); setMenuVisible(false); }} 
                title={goal.name} 
              />
            ))}
          </Menu>
        </View>

        <TextInput
          label="Notes (Optional)"
          value={notes}
          onChangeText={setNotes}
          mode="outlined"
          multiline
          numberOfLines={3}
          style={styles.input}
          placeholder="e.g. Did not order food today"
        />

        <Button mode="contained" onPress={handleSave} style={styles.saveBtn}>
          {editingSavings ? 'Update Savings' : 'Save Amount'}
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
  goalBtn: {
    justifyContent: 'flex-start',
    paddingVertical: 4,
  },
  saveBtn: {
    marginTop: 16,
    paddingVertical: 6,
  }
});
