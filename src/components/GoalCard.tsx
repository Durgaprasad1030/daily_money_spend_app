import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme, IconButton, ProgressBar } from 'react-native-paper';
import { SavingsGoal } from '../types';

interface Props {
  goal: SavingsGoal;
  onPress?: () => void;
  onDelete?: () => void;
}

export const GoalCard = ({ goal, onPress, onDelete }: Props) => {
  const theme = useTheme();
  
  const progress = goal.targetAmount > 0 ? (goal.currentSavedAmount / goal.targetAmount) : 0;
  const progressPercentage = Math.min(progress * 100, 100).toFixed(1);

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <View style={styles.header}>
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>{goal.name}</Text>
          {onDelete && (
            <IconButton icon="delete" iconColor={theme.colors.error} size={20} onPress={onDelete} />
          )}
        </View>
        
        <View style={styles.amounts}>
          <Text variant="bodyMedium" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>
            ₹{goal.currentSavedAmount.toLocaleString()}
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            of ₹{goal.targetAmount.toLocaleString()}
          </Text>
        </View>
        
        <ProgressBar progress={progress} color={theme.colors.primary} style={styles.progressBar} />
        
        <View style={styles.footer}>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {progressPercentage}% Completed
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            Remaining: ₹{(goal.targetAmount - goal.currentSavedAmount).toLocaleString()}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 16,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  amounts: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});
