import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, useTheme, Card, ProgressBar, Button } from 'react-native-paper';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type ScreenRouteProp = RouteProp<RootStackParamList, 'GoalDetails'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const GoalDetailsScreen = () => {
  const theme = useTheme();
  const route = useRoute<ScreenRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { goal } = route.params;

  const progress = goal.targetAmount > 0 ? (goal.currentSavedAmount / goal.targetAmount) : 0;
  const progressPercentage = Math.min(progress * 100, 100).toFixed(1);
  const remaining = Math.max(0, goal.targetAmount - goal.currentSavedAmount);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={{ color: theme.colors.primary, marginBottom: 16 }}>
            {goal.name}
          </Text>

          <View style={styles.row}>
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>Target Amount:</Text>
            <Text variant="titleMedium">₹{goal.targetAmount.toLocaleString()}</Text>
          </View>

          <View style={styles.row}>
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>Saved Amount:</Text>
            <Text variant="titleMedium" style={{ color: theme.colors.success }}>₹{goal.currentSavedAmount.toLocaleString()}</Text>
          </View>

          <View style={styles.row}>
            <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>Remaining Amount:</Text>
            <Text variant="titleMedium" style={{ color: theme.colors.error }}>₹{remaining.toLocaleString()}</Text>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.row}>
              <Text variant="labelLarge">Progress</Text>
              <Text variant="labelLarge" style={{ color: theme.colors.primary }}>{progressPercentage}%</Text>
            </View>
            <ProgressBar progress={progress} color={theme.colors.primary} style={styles.progressBar} />
          </View>

          {goal.notes ? (
            <View style={styles.notesContainer}>
              <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>Notes:</Text>
              <Text variant="bodyMedium">{goal.notes}</Text>
            </View>
          ) : null}
        </Card.Content>
        <Card.Actions>
          <Button onPress={() => navigation.navigate('AddGoal', { goalToEdit: goal })}>Edit Goal</Button>
        </Card.Actions>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  progressContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  progressBar: {
    height: 12,
    borderRadius: 6,
    marginTop: 8,
  },
  notesContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ccc',
  }
});
