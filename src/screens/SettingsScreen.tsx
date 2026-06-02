import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, useTheme, Card, TextInput, Button, Switch, Divider, Portal, Dialog } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { StorageService, STORAGE_KEYS } from '../services/StorageService';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const SettingsScreen = () => {
  const getOrdinal = (n: number) => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return s[(v - 20) % 10] || s[v] || s[0];
  };

  const theme = useTheme();
  const { settings, updateSettings, resetData } = useFinance();
  
  const [salaryStr, setSalaryStr] = useState(settings.salary.toString());
  const [startDateStr, setStartDateStr] = useState(settings.salaryCycle.startDate.toString());
  const [endDateStr, setEndDateStr] = useState(settings.salaryCycle.endDate.toString());
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [isEditingSalary, setIsEditingSalary] = useState(false);

  const handleSaveConfig = async () => {
    const salary = parseFloat(salaryStr) || 0;
    const startDate = parseInt(startDateStr, 10) || 1;
    const endDate = parseInt(endDateStr, 10) || 31;
    
    if (startDate < 1 || startDate > 31 || endDate < 1 || endDate > 31) {
      Alert.alert('Invalid Cycle', 'Cycle dates must be between 1 and 31.');
      return;
    }

    await updateSettings({
      salary,
      salaryCycle: { startDate, endDate }
    });
    setIsEditingSalary(false);
    Alert.alert('Success', 'Settings updated successfully.');
  };

  const handleToggleTheme = () => {
    updateSettings({ darkMode: !settings.darkMode });
  };

  const handleExportData = async () => {
    try {
      const allData = await AsyncStorage.multiGet(Object.values(STORAGE_KEYS));
      const exportJson = JSON.stringify(allData);
      // In a real app, use expo-file-system and expo-sharing to save/share this file.
      // For this implementation, we will alert success.
      console.log('Exported Data:', exportJson);
      Alert.alert('Export Successful', 'Check console for exported data string.');
    } catch (e) {
      Alert.alert('Export Failed', 'An error occurred while exporting.');
    }
  };

  const performReset = async () => {
    setShowResetDialog(false);
    await resetData();
    Alert.alert('Reset Successful', 'All data has been cleared.');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Title 
          title="Salary Configuration" 
          right={(props) => (
            !isEditingSalary ? (
              <Button onPress={() => setIsEditingSalary(true)}>Edit</Button>
            ) : (
              <Button onPress={() => setIsEditingSalary(false)} textColor={theme.colors.error}>Cancel</Button>
            )
          )}
        />
        <Card.Content>
          {!isEditingSalary ? (
            <View>
              <View style={styles.settingRow}>
                <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>Monthly Salary</Text>
                <Text variant="titleMedium">₹{settings.salary.toLocaleString()}</Text>
              </View>
              <Divider style={{ marginVertical: 12 }} />
              <View style={styles.settingRow}>
                <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>Salary Cycle</Text>
                <Text variant="titleMedium">
                  {settings.salaryCycle.startDate}{getOrdinal(settings.salaryCycle.startDate)} to {settings.salaryCycle.endDate}{getOrdinal(settings.salaryCycle.endDate)}
                </Text>
              </View>
            </View>
          ) : (
            <View>
              <TextInput
                label="Monthly Salary"
                value={salaryStr}
                onChangeText={setSalaryStr}
                keyboardType="numeric"
                mode="outlined"
                style={styles.input}
                left={<TextInput.Affix text="₹" />}
              />
              <View style={styles.row}>
                <TextInput
                  label="Cycle Start Date (1-31)"
                  value={startDateStr}
                  onChangeText={setStartDateStr}
                  keyboardType="numeric"
                  mode="outlined"
                  style={[styles.input, { flex: 1, marginRight: 8 }]}
                />
                <TextInput
                  label="Cycle End Date (1-31)"
                  value={endDateStr}
                  onChangeText={setEndDateStr}
                  keyboardType="numeric"
                  mode="outlined"
                  style={[styles.input, { flex: 1, marginLeft: 8 }]}
                />
              </View>
              <Button mode="contained" onPress={handleSaveConfig} style={styles.button}>
                Save Configuration
              </Button>
            </View>
          )}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="App Settings" />
        <Card.Content>
          <View style={styles.settingRow}>
            <Text variant="bodyLarge">Dark Mode</Text>
            <Switch value={settings.darkMode} onValueChange={handleToggleTheme} />
          </View>
          <Divider style={{ marginVertical: 16 }} />
          <Button mode="outlined" onPress={handleExportData} icon="export" style={styles.actionBtn}>
            Export Data
          </Button>
          <Button 
            mode="outlined" 
            onPress={() => setShowResetDialog(true)} 
            icon="delete-forever" 
            textColor={theme.colors.error}
            style={[styles.actionBtn, { borderColor: theme.colors.error }]}
          >
            Reset Application Data
          </Button>
        </Card.Content>
      </Card>

      <Portal>
        <Dialog visible={showResetDialog} onDismiss={() => setShowResetDialog(false)}>
          <Dialog.Title>Confirm Reset</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              Are you sure you want to delete all your data? This action cannot be undone.
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowResetDialog(false)}>Cancel</Button>
            <Button onPress={performReset} textColor={theme.colors.error}>Reset Data</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  input: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    marginTop: 8,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionBtn: {
    marginBottom: 12,
  }
});
