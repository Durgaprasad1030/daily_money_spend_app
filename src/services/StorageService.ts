import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction, Savings, SavingsGoal, JournalEntry, Settings } from '../types';

const STORAGE_KEYS = {
  SETTINGS: '@settings',
  TRANSACTIONS: '@transactions',
  SAVINGS: '@savings',
  GOALS: '@goals',
  JOURNAL: '@journal',
};

const DEFAULT_SETTINGS: Settings = {
  salary: 0,
  salaryCycle: { startDate: 1, endDate: 31 },
  darkMode: true,
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
};

export const StorageService = {
  // Settings
  getSettings: async (): Promise<Settings> => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Error reading settings', error);
      return DEFAULT_SETTINGS;
    }
  },
  saveSettings: async (settings: Settings): Promise<void> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings', error);
    }
  },

  // Generic Get/Set Array Data
  getData: async <T>(key: string): Promise<T[]> => {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error(`Error reading ${key}`, error);
      return [];
    }
  },
  saveData: async <T>(key: string, data: T[]): Promise<void> => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Error saving ${key}`, error);
    }
  },

  // Reset
  resetAll: async (): Promise<void> => {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.SETTINGS,
        STORAGE_KEYS.TRANSACTIONS,
        STORAGE_KEYS.SAVINGS,
        STORAGE_KEYS.GOALS,
        STORAGE_KEYS.JOURNAL,
      ]);
    } catch (error) {
      console.error('Error resetting data', error);
    }
  },
};

export { STORAGE_KEYS };
