import { Stack } from 'expo-router';
import { useFonts, Outfit_700Bold, Outfit_600SemiBold } from '@expo-google-fonts/outfit';
import { Inter_400Regular } from '@expo-google-fonts/inter';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { colorScheme } from "nativewind";
import { StyleSheet } from "react-native-css-interop";
import './global.css';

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
    colorScheme.set("dark");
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
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="history" />
      <Stack.Screen name="preview/[id]" />
    </Stack>

  );
}
