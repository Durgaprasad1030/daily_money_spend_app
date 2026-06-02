import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useTheme, Searchbar } from 'react-native-paper';
import { useFinance } from '../context/FinanceContext';
import { SavingsCard } from '../components/SavingsCard';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const SavingsScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { savings, deleteSavings } = useFinance();
  
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = savings.filter(s => 
    (s.notes && s.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
    s.amount.toString().includes(searchQuery)
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search savings..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          elevation={1}
        />
      </View>
      
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <SavingsCard 
            savings={item} 
            index={index}
            onPress={() => navigation.navigate('AddSavings', { savingsToEdit: item })}
            onDelete={() => deleteSavings(item.id)}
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
    marginBottom: 8,
  },
  list: {
    paddingBottom: 24,
  }
});
