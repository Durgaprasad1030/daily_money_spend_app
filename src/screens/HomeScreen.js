import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import SummaryCard from '../components/SummaryCard';
import EntryForm from '../components/EntryForm';
import EntryList from '../components/EntryList';
import { useApp } from '../context/AppContext';

const HomeScreen = () => {
  const { isDarkMode } = useApp();
  const colors = isDarkMode ? require('../theme/colors').darkColors : require('../theme/colors').lightColors;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView} nestedScrollEnabled={true} showsVerticalScrollIndicator={false}>
        <Header />
        <SummaryCard />
        <View style={styles.spacer} />
        <EntryForm />
        <View style={styles.spacer} />
        <EntryList />
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  spacer: {
    height: 16,
  },
  bottomSpacer: {
    height: 30,
  },
});

export default HomeScreen;
