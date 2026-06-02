import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useTheme, Searchbar, SegmentedButtons } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { TransactionCard } from '../components/TransactionCard';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const ExpensesScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { transactions, deleteTransaction } = useFinance();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date'); // date or amount

  const filtered = transactions.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (t.notes && t.notes.toLowerCase().includes(searchQuery.toLowerCase()))
  ).sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return b.amount - a.amount;
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search expenses..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          elevation={1}
        />
        <SegmentedButtons
          value={sortBy}
          onValueChange={setSortBy}
          buttons={[
            { value: 'date', label: 'Recent' },
            { value: 'amount', label: 'Highest' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>
      
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <TransactionCard 
            transaction={item} 
            index={index}
            onPress={() => navigation.navigate('AddExpense', { transactionToEdit: item })}
            onDelete={() => deleteTransaction(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  searchBar: {
    marginBottom: 12,
  },
  segmentedButtons: {
    marginBottom: 8,
  },
  list: {
    paddingBottom: 24,
  }
});
