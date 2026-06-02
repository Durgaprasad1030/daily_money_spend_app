import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, useTheme } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';

type ScreenRouteProp = RouteProp<RootStackParamList, 'AddGoal'>;

export const AddGoalScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute<ScreenRouteProp>();
  const { addGoal, updateGoal } = useFinance();
  
  const editingGoal = route.params?.goalToEdit;

  const [name, setName] = useState(editingGoal?.name || '');
  const [targetAmount, setTargetAmount] = useState(editingGoal?.targetAmount.toString() || '');
  const [notes, setNotes] = useState(editingGoal?.notes || '');

  const handleSave = async () => {
    if (!name || !targetAmount) return;

    const payload = {
      name,
      targetAmount: parseFloat(targetAmount) || 0,
      notes,
    };

    if (editingGoal) {
      await updateGoal({ ...editingGoal, ...payload });
    } else {
      await addGoal(payload);
    }
    navigation.goBack();
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.form}>
        <TextInput
          label="Goal Name"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
          placeholder="e.g. Laptop, Bike, Emergency Fund"
        />
        <TextInput
          label="Target Amount"
          value={targetAmount}
          onChangeText={setTargetAmount}
          keyboardType="numeric"
          mode="outlined"
          style={styles.input}
          left={<TextInput.Affix text="₹" />}
        />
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
          {editingGoal ? 'Update Goal' : 'Create Goal'}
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
  saveBtn: {
    marginTop: 16,
    paddingVertical: 6,
  }
});
