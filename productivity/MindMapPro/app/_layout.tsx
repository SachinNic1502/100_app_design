import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useFonts, Outfit_700Bold, Outfit_600SemiBold } from '@expo-google-fonts/outfit';
import { Inter_400Regular } from '@expo-google-fonts/inter';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono';
import * as SplashScreen from 'expo-splash-screen';
import { View, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../global.css';

// Direct interop / nativewind force dark mode
import { colorScheme } from "nativewind";
import { StyleSheet } from "react-native-css-interop";

SplashScreen.preventAutoHideAsync();

// Fix for manually setting color scheme on web
// @ts-ignore
if (StyleSheet.setFlag) {
  // @ts-ignore
  StyleSheet.setFlag('darkMode', 'class');
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Outfit_700Bold,
    Outfit_600SemiBold,
    Inter_400Regular,
    JetBrainsMono_500Medium,
  });

  useEffect(() => {
    // Switch to Radiant Light Theme
    colorScheme.set('light');
  }, []);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'fade_from_bottom',
            contentStyle: { backgroundColor: '#FFFFFF' },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="create" options={{ presentation: 'modal', animation: 'fade_from_bottom' }} />
          <Stack.Screen name="canvas/[id]" options={{ presentation: 'transparentModal', animation: 'slide_from_bottom' }} />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
