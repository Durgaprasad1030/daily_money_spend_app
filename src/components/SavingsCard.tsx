import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, useTheme, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Savings } from '../types';
import { format } from 'date-fns';
import { useFinance } from '../context/FinanceContext';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface Props {
  savings: Savings;
  onPress?: () => void;
  onDelete?: () => void;
  index: number;
}

export const SavingsCard = ({ savings, onPress, onDelete, index }: Props) => {
  const theme = useTheme();
  const { goals } = useFinance();
  
  const relatedGoal = savings.goalId ? goals.find(g => g.id === savings.goalId) : null;

  return (
    <Animated.View entering={FadeInDown.delay(index * 100).springify()}>
      <Card style={styles.card} onPress={onPress}>
        <Card.Content style={styles.content}>
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.success + '20' }]}>
            <MaterialCommunityIcons name="piggy-bank-outline" size={24} color={theme.colors.success} />
          </View>
          <View style={styles.details}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
              ₹{savings.amount.toLocaleString()}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {format(new Date(savings.date), 'MMM dd, yyyy')}
              {relatedGoal ? ` • ${relatedGoal.name}` : ''}
            </Text>
            {savings.notes ? (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}>
                {savings.notes}
              </Text>
            ) : null}
          </View>
          <View style={styles.rightSection}>
            {onDelete && (
              <IconButton
                icon="delete"
                iconColor={theme.colors.error}
                size={20}
                onPress={onDelete}
              />
            )}
          </View>
        </Card.Content>
      </Card>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 16,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  details: {
    flex: 1,
  },
  rightSection: {
    alignItems: 'flex-end',
  }
});
