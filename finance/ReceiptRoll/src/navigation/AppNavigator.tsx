import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

import { colors } from '../constants/theme';
import { icons } from '../constants/icons';

import ReceiptScreen from '../screens/ReceiptScreen';
import ExpensesScreen from '../screens/ExpensesScreen';
import TaxReportScreen from '../screens/TaxReportScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({ focused, icon }: { focused: boolean; icon: string }) => {
  return (
    <View style={[styles.tabIconContainer, focused && styles.tabIconFocused]}>
      <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>{icon}</Text>
    </View>
  );
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: styles.tabBar,
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="Receipt"
          component={ReceiptScreen}
          options={{
            tabBarLabel: 'Receipt',
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.receipt} />,
          }}
        />
        <Tab.Screen
          name="Expenses"
          component={ExpensesScreen}
          options={{
            tabBarLabel: 'Expenses',
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.expenses} />,
          }}
        />
        <Tab.Screen
          name="TaxReport"
          component={TaxReportScreen}
          options={{
            tabBarLabel: 'Report',
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.report} />,
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarLabel: 'Settings',
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.settings} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconFocused: {
    opacity: 1,
  },
  tabIcon: {
    fontSize: 24,
    opacity: 0.6,
  },
});
