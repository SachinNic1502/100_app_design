import { Stack } from 'expo-router';
import { useFonts, Outfit_700Bold, Outfit_600SemiBold } from '@expo-google-fonts/outfit';
import { Inter_400Regular } from '@expo-google-fonts/inter';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import './global.css';

SplashScreen.preventAutoHideAsync();

import { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { colorScheme } from "nativewind";
import { StyleSheet } from "react-native-css-interop";

import { AnimatedSplashScreen } from '../components/ui/AnimatedSplashScreen';

// Fix for manually setting color scheme on web
if (StyleSheet.setFlag) {
  StyleSheet.setFlag('darkMode', 'class');
}



export default function RootLayout() {
  const [isSplashComplete, setIsSplashComplete] = useState(false);

  useEffect(() => {
    colorScheme.set("dark");
  }, []);
  
  const [loaded, error] = useFonts({
    Outfit_700Bold,
    Outfit_600SemiBold,
    Inter_400Regular,
    JetBrainsMono_500Medium,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  if (!isSplashComplete) {
    return <AnimatedSplashScreen onAnimationComplete={() => setIsSplashComplete(true)} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="timer/[id]" options={{ presentation: 'modal', headerShown: false }} />
        <Stack.Screen name="analytics" options={{ headerShown: false }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
