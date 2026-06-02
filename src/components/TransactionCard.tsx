import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, useTheme, IconButton } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Transaction } from '../types';
import { CATEGORY_COLORS } from '../constants/theme';
import { format } from 'date-fns';

import Animated, { FadeInDown } from 'react-native-reanimated';

interface Props {
  transaction: Transaction;
  onPress?: () => void;
  onDelete?: () => void;
  index: number;
}

const getCategoryIcon = (category: string) => {
  const icons: Record<string, keyof typeof MaterialCommunityIcons.glyphMap> = {
    Food: 'food-fork-drink',
    Travel: 'car',
    Shopping: 'shopping',
    Rent: 'home',
    Bills: 'file-document-outline',
    Entertainment: 'movie',
    Health: 'medical-bag',
    Education: 'school',
    Investment: 'chart-line',
    Family: 'account-group',
    Other: 'dots-horizontal',
  };
  return icons[category] || 'cash';
};

export const TransactionCard = ({ transaction, onPress, onDelete, index }: Props) => {
  const theme = useTheme();
  const color = CATEGORY_COLORS[transaction.category] || theme.colors.primary;

  return (
    <Animated.View entering={FadeInDown.delay(index * 100).springify()}>
      <Card style={styles.card} onPress={onPress}>
        <Card.Content style={styles.content}>
          <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
            <MaterialCommunityIcons name={getCategoryIcon(transaction.category)} size={24} color={color} />
          </View>
          <View style={styles.details}>
            <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>{transaction.title}</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {transaction.category} • {format(new Date(transaction.date), 'MMM dd, yyyy')}
            </Text>
          </View>
          <View style={styles.rightSection}>
            <Text variant="titleMedium" style={{ color: theme.colors.error, fontWeight: 'bold' }}>
              -₹{transaction.amount.toLocaleString()}
            </Text>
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
