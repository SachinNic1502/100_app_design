/**
 * Smart Cash & Business Management System
 * CashCalc - Complete Fintech Solution for SMEs
 */

import React, { useEffect, useState } from 'react';
import { StatusBar, AppState, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/context/ThemeContext';
import { AuthNavigator } from './src/navigation/AuthNavigator';
import { MainNavigator } from './src/navigation/MainNavigator';
import { useThemeContext } from './src/context/ThemeContext';

const AppContent: React.FC = () => {
  const { colorScheme } = useThemeContext();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate checking authentication status
    const checkAuth = async () => {
      // In a real app, you would check secure storage or API
      await new Promise<void>(resolve => {
        const timer = setTimeout(resolve, 2000);
        return () => clearTimeout(timer);
      });
      setIsLoading(false);
      // For demo purposes, start with auth screen
      setIsAuthenticated(false);
    };

    checkAuth();
  }, []);

  useEffect(() => {
    // Handle app state changes
    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'active') {
        // App came to foreground, could check auth status
      }
    };

    const subscription = AppState.addEventListener('change', (nextAppState) => handleAppStateChange(nextAppState));

    return () => subscription?.remove();
  }, []);

  if (isLoading) {
    // Show splash screen while loading
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <StatusBar
        barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colorScheme === 'dark' ? '#0B0B0F' : '#F8FAFC'}
        translucent={false}
      />
      {isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

// Simple splash screen component for loading state
const SplashScreen: React.FC = () => {
  return (
    <ThemeProvider>
      <View style={{
        flex: 1,
        backgroundColor: '#0B0B0F',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <Text style={{
          fontSize: 48,
          marginBottom: 16,
        }}>💰</Text>
        <Text style={{
          fontSize: 32,
          fontWeight: 'bold',
          color: '#FACC15',
        }}>CashCalc</Text>
        <Text style={{
          fontSize: 16,
          color: '#A1A1AA',
          marginTop: 8,
        }}>Smart Cash & Business Management</Text>
      </View>
    </ThemeProvider>
  );
};

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <ThemeProvider defaultColorScheme="dark">
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
};

export default App;
