import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

import { colors } from '../constants/theme';
import { icons } from '../constants/icons';
import DashboardScreen from '../screens/DashboardScreen';
import FlashcardsScreen from '../screens/FlashcardsScreen';
import LessonsScreen from '../screens/LessonsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({ focused, icon }: { focused: boolean; icon: string }) => {
  return (
    <View style={[styles.tabIconContainer, focused && styles.tabIconContainerFocused]}>
      <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>{icon}</Text>
    </View>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: styles.tabBar,
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.dashboard} />,
            tabBarLabel: 'Dashboard',
          }}
        />
        <Tab.Screen
          name="Flashcards"
          component={FlashcardsScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.flashcards} />,
            tabBarLabel: 'Flashcards',
          }}
        />
        <Tab.Screen
          name="Lessons"
          component={LessonsScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.lessons} />,
            tabBarLabel: 'Lessons',
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.settings} />,
            tabBarLabel: 'Settings',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    height: 60,
    paddingBottom: 8,
  },
  tabIconContainer: {
    padding: 8,
    borderRadius: 20,
  },
  tabIconContainerFocused: {
    backgroundColor: colors.primary + '20',
  },
  tabIcon: {
    fontSize: 20,
  },
  tabIconFocused: {
    color: colors.primary,
  },
});

export default AppNavigator;
