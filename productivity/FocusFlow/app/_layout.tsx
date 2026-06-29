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
import { AnimatedSplashScreen } from '../components/ui/AnimatedSplashScreen';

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
    return (
      <AnimatedSplashScreen 
        onAnimationComplete={() => setIsSplashComplete(true)} 
      />
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#0F172A' }}>
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="presets" options={{ presentation: 'modal' }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
