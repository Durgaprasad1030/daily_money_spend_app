import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { formatDate } from '../utils/formatters';

const Header = () => {
  const { selectedDate, isDarkMode, navigateDate, goToToday, toggleTheme } = useApp();
  const colors = isDarkMode ? require('../theme/colors').darkColors : require('../theme/colors').lightColors;

  const isToday = new Date().toDateString() === selectedDate.toDateString();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <View style={styles.headerTop}>
        <View>
          <Text style={[styles.greeting, { color: colors.textSecondary }]}>Good day</Text>
          <Text style={[styles.title, { color: colors.text }]}>Daily Money</Text>
        </View>
        <TouchableOpacity
          onPress={toggleTheme}
          style={[styles.themeButton, { backgroundColor: colors.background }]}
        >
          <Ionicons
            name={isDarkMode ? 'moon' : 'sunny'}
            size={22}
            color={isDarkMode ? colors.primaryLight : colors.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.dateCard}>
        <TouchableOpacity
          onPress={() => navigateDate(-1)}
          style={styles.navButton}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.dateContent}>
          <Text style={[styles.dateText, { color: colors.text }]}>
            {formatDate(selectedDate)}
          </Text>
          {isToday ? (
            <View style={styles.todayBadge}>
              <Text style={styles.todayBadgeText}>Today</Text>
            </View>
          ) : (
            <TouchableOpacity onPress={goToToday}>
              <Text style={[styles.todayLink, { color: colors.primary }]}>Back to Today</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          onPress={() => navigateDate(1)}
          style={styles.navButton}
        >
          <Ionicons name="chevron-forward" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateContent: {
    flex: 1,
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  todayBadge: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  todayBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  todayLink: {
    fontSize: 13,
    fontWeight: '600',
  },
});

export default Header;
