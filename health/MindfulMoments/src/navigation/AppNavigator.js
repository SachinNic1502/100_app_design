import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, Animated } from 'react-native';

import { colors, spacing } from '../constants/theme';
import { icons } from '../constants/icons';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import BreathingScreen from '../screens/BreathingScreen';
import MeditationScreen from '../screens/MeditationScreen';
import JournalScreen from '../screens/JournalScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Animated Tab Icon Component
const AnimatedTabIcon = ({ focused, name }) => {
  const scaleValue = React.useRef(new Animated.Value(focused ? 1.2 : 1)).current;
  
  React.useEffect(() => {
    Animated.timing(scaleValue, {
      toValue: focused ? 1.2 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [focused]);
  
  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleValue }],
      }}
    >
      <Text
        style={{
          fontSize: 24,
          opacity: focused ? 1 : 0.7,
        }}
      >
        {name}
      </Text>
    </Animated.View>
  );
};

// Tab Navigator
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let iconName;
          
          switch (route.name) {
            case 'Home':
              iconName = icons.home;
              break;
            case 'Breathing':
              iconName = icons.breathing;
              break;
            case 'Meditation':
              iconName = icons.meditation;
              break;
            case 'Journal':
              iconName = icons.journal;
              break;
            case 'Profile':
              iconName = icons.profile;
              break;
            default:
              iconName = icons.home;
          }
          
          return <AnimatedTabIcon focused={focused} name={iconName} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: 80,
          paddingBottom: 20,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ title: 'MindfulMoments' }}
      />
      <Tab.Screen 
        name="Breathing" 
        component={BreathingScreen}
        options={{ title: 'Breathing' }}
      />
      <Tab.Screen 
        name="Meditation" 
        component={MeditationScreen}
        options={{ title: 'Meditation' }}
      />
      <Tab.Screen 
        name="Journal" 
        component={JournalScreen}
        options={{ title: 'Journal' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

// Main App Navigator
const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
