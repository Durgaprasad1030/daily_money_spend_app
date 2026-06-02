import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

// Custom Colors to make it look premium
const customColors = {
  primary: '#4ade80', // Vibrant green
  secondary: '#818cf8', // Indigo
  tertiary: '#f472b6', // Pink
  error: '#ef4444',
  success: '#10b981',
  warning: '#f59e0b',
  info: '#3b82f6',
};

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    ...customColors,
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceVariant: '#f1f5f9',
    onSurface: '#0f172a',
    onSurfaceVariant: '#475569',
    outline: '#cbd5e1',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    ...customColors,
    primary: '#22c55e',
    background: '#0f172a', // Slate 900
    surface: '#1e293b', // Slate 800
    surfaceVariant: '#334155', // Slate 700
    onSurface: '#f8fafc',
    onSurfaceVariant: '#cbd5e1',
    outline: '#475569',
  },
};

export const CATEGORY_COLORS: Record<string, string> = {
  Food: '#f59e0b',
  Travel: '#3b82f6',
  Shopping: '#ec4899',
  Rent: '#8b5cf6',
  Bills: '#ef4444',
  Entertainment: '#8b5cf6',
  Health: '#10b981',
  Education: '#06b6d4',
  Investment: '#14b8a6',
  Family: '#f97316',
  Other: '#64748b',
};
