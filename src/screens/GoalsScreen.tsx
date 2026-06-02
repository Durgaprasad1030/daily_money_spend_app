import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useTheme, FAB } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { GoalCard } from '../components/GoalCard';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const GoalsScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { goals, deleteGoal } = useFinance();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={goals}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <GoalCard 
            goal={item} 
            onPress={() => navigation.navigate('GoalDetails', { goal: item })}
            onDelete={() => deleteGoal(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
      />
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primaryContainer }]}
        onPress={() => navigation.navigate('AddGoal', {})}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingTop: 16,
    paddingBottom: 80,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
