import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppNavigator } from './src/navigation/AppNavigator';
import { FinanceProvider, useFinance } from './src/context/FinanceContext';
import { lightTheme, darkTheme } from './src/constants/theme';

const MainApp = () => {
  const { settings } = useFinance();
  const theme = settings.darkMode ? darkTheme : lightTheme;

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </PaperProvider>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <FinanceProvider>
        <MainApp />
      </FinanceProvider>
    </SafeAreaProvider>
  );
}
