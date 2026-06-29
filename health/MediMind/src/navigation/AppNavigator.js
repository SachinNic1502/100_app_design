import React, { useRef, useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Animated, Text } from 'react-native';

import { colors, spacing } from '../constants/theme';
import { icons } from '../constants/icons';

import HomeScreen from '../screens/HomeScreen';
import MedicationsScreen from '../screens/MedicationsScreen';
import RemindersScreen from '../screens/RemindersScreen';
import CalendarScreen from '../screens/CalendarScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Animated Tab Icon Component
const AnimatedTabIcon = ({ focused, name }) => {
  const scaleValue = useRef(new Animated.Value(focused ? 1.2 : 1)).current;
  
  useEffect(() => {
    Animated.timing(scaleValue, {
      toValue: focused ? 1.2 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [focused]);
  
  return (
    <Animated.View
      style={{
        transform: [
          {
            scale: scaleValue,
          },
        ],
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

// Main Tab Navigator
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: spacing.sm,
          paddingTop: spacing.sm,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused }) => {
          let iconName;
          switch (route.name) {
            case 'Home':
              iconName = icons.home;
              break;
            case 'Medications':
              iconName = icons.medications;
              break;
            case 'Reminders':
              iconName = icons.reminders;
              break;
            case 'Calendar':
              iconName = icons.calendar;
              break;
            case 'Profile':
              iconName = icons.settings;
              break;
            default:
              iconName = icons.home;
          }
          return <AnimatedTabIcon focused={focused} name={iconName} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Medications" component={MedicationsScreen} />
      <Tab.Screen name="Reminders" component={RemindersScreen} />
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// Root Stack Navigator
const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
      }}
    >
      <Stack.Screen name="MainTabs" component={TabNavigator} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
