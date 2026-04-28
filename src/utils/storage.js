import AsyncStorage from '@react-native-async-storage/async-storage';

const ENTRIES_KEY = '@daily_money_entries';
const THEME_KEY = '@daily_money_theme';

export const saveEntries = async (entries) => {
  try {
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error('Error saving entries:', error);
  }
};

export const loadEntries = async () => {
  try {
    const data = await AsyncStorage.getItem(ENTRIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading entries:', error);
    return [];
  }
};

export const saveTheme = async (isDark) => {
  try {
    await AsyncStorage.setItem(THEME_KEY, JSON.stringify(isDark));
  } catch (error) {
    console.error('Error saving theme:', error);
  }
};

export const loadTheme = async () => {
  try {
    const data = await AsyncStorage.getItem(THEME_KEY);
    return data ? JSON.parse(data) : false;
  } catch (error) {
    console.error('Error loading theme:', error);
    return false;
  }
};
