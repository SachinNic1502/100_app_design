import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Animated, Text } from 'react-native';

import { colors, spacing } from '../constants/theme';
import { icons } from '../constants/icons';

import HomeScreen from '../screens/HomeScreen';
import WeightScreen from '../screens/WeightScreen';
import GoalsScreen from '../screens/GoalsScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Animated Tab Icon Component
const AnimatedTabIcon = ({ focused, name }) => {
  return (
    <Animated.View
      style={{
        transform: [
          {
            scale: focused ? 1.2 : 1,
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
            case 'Weight':
              iconName = icons.weight;
              break;
            case 'Goals':
              iconName = icons.goals;
              break;
            case 'Progress':
              iconName = icons.progress;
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
      <Tab.Screen name="Weight" component={WeightScreen} />
      <Tab.Screen name="Goals" component={GoalsScreen} />
      <Tab.Screen name="Progress" component={ProgressScreen} />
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
