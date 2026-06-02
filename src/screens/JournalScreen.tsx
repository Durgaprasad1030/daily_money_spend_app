import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useTheme, Text, Card, IconButton, TextInput, Button } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { format } from 'date-fns';
import DateTimePicker from '@react-native-community/datetimepicker';
import Animated, { FadeInDown } from 'react-native-reanimated';

export const JournalScreen = () => {
  const theme = useTheme();
  const { journalEntries, addJournalEntry, deleteJournalEntry } = useFinance();
  
  const [newEntry, setNewEntry] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = async () => {
    if (!newEntry.trim()) return;
    await addJournalEntry({
      date: date.toISOString(),
      notes: newEntry.trim(),
    });
    setNewEntry('');
    setDate(new Date()); // Reset date
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.inputContainer}>
        <TextInput
          mode="outlined"
          placeholder="How did you spend/save today?"
          value={newEntry}
          onChangeText={setNewEntry}
          multiline
          numberOfLines={3}
          style={styles.input}
        />
        <View style={styles.actionRow}>
          <Button 
            mode="text" 
            onPress={() => setShowDatePicker(true)}
            icon="calendar"
          >
            {format(date, 'MMM dd, yyyy')}
          </Button>
          <Button mode="contained" onPress={handleSave} style={styles.saveBtn}>
            Add Entry
          </Button>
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
      </View>
      
      <FlatList
        data={journalEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 100).springify()}>
            <Card style={styles.card}>
              <Card.Content>
                <View style={styles.header}>
                  <Text variant="titleSmall" style={{ color: theme.colors.primary }}>
                    {format(new Date(item.date), 'EEEE, MMM dd, yyyy')}
                  </Text>
                  <IconButton
                    icon="delete"
                    size={18}
                    iconColor={theme.colors.error}
                    onPress={() => deleteJournalEntry(item.id)}
                    style={styles.deleteBtn}
                  />
                </View>
                <Text variant="bodyMedium" style={{ marginTop: 8 }}>{item.notes}</Text>
              </Card.Content>
            </Card>
          </Animated.View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.02)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  input: {
    backgroundColor: 'transparent',
  },
  saveBtn: {
    marginTop: 12,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deleteBtn: {
    margin: 0,
    padding: 0,
  }
});
