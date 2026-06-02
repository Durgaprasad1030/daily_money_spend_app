const fs = require('fs');
const path = require('path');

const screens = [
  'DashboardScreen',
  'ExpensesScreen',
  'SavingsScreen',
  'AnalyticsScreen',
  'ReportsScreen',
  'SettingsScreen',
  'AddExpenseScreen',
  'AddSavingsScreen',
  'AddGoalScreen',
  'GoalDetailsScreen',
  'JournalScreen',
  'GoalsScreen'
];

const dir = path.join(__dirname, 'src', 'screens');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

screens.forEach(screen => {
  const content = `import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

export const ${screen} = () => {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium">${screen}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
`;
  fs.writeFileSync(path.join(dir, `${screen}.tsx`), content);
});
console.log('Screens generated successfully.');
