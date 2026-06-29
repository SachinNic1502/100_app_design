import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Animated, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { colors, spacing, fontSize } from '../constants/theme';
import { icons } from '../constants/icons';

// Screens (will be created)
import HomeScreen from '../screens/HomeScreen';
import TransactionsScreen from '../screens/TransactionsScreen';
import BudgetScreen from '../screens/BudgetScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Top Navigation Categories
const topCategories = [
  { id: 'finance', label: 'Finance', icon: icons.home },
  { id: 'analytics', label: 'Analytics', icon: icons.analytics },
  { id: 'profile', label: 'Profile', icon: icons.profile },
];

// Animated Tab Icon Component
const AnimatedTabIcon = ({ focused, icon }) => {
  const scaleAnim = React.useRef(new Animated.Value(focused ? 1.2 : 1)).current;

  React.useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: focused ? 1.2 : 1,
      useNativeDriver: true,
      tension: 50,
      friction: 7,
    }).start();
  }, [focused]);

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.Text style={{ fontSize: 24, transform: [{ scale: scaleAnim }] }}>
        {icon}
      </Animated.Text>
    </View>
  );
};

// Tab Navigator
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: 70,
          paddingBottom: spacing.md,
          paddingTop: spacing.sm,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon focused={focused} icon={icons.home} />
          ),
        }}
      />
      <Tab.Screen
        name="Transactions"
        component={TransactionsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon focused={focused} icon={icons.transactions} />
          ),
        }}
      />
      <Tab.Screen
        name="Budget"
        component={BudgetScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon focused={focused} icon={icons.budget} />
          ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon focused={focused} icon={icons.analytics} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon focused={focused} icon={icons.profile} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Top Navigation Bar Component
const TopNavBar = ({ activeCategory, onCategoryChange }) => {
  return (
    <View style={styles.topNavBar}>
      {topCategories.map((category) => (
        <TouchableOpacity
          key={category.id}
          style={[
            styles.topNavTab,
            activeCategory === category.id && styles.topNavTabActive,
          ]}
          onPress={() => onCategoryChange(category.id)}
        >
          <Text style={[
            styles.topNavIcon,
            activeCategory === category.id && styles.topNavIconActive,
          ]}>
            {category.icon}
          </Text>
          <Text style={[
            styles.topNavLabel,
            activeCategory === category.id && styles.topNavLabelActive,
          ]}>
            {category.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// Main App Navigator with Bottom Navigation only
const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs">
        {() => (
          <View style={{ flex: 1 }}>
            <View style={styles.topSpacer} />
            <Tab.Navigator
              screenOptions={{
                headerShown: false,
                tabBarStyle: {
                  backgroundColor: colors.card,
                  borderTopWidth: 1,
                  borderTopColor: colors.border,
                  height: 70,
                  paddingBottom: spacing.md,
                  paddingTop: spacing.sm,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
              }}
            >
              <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <AnimatedTabIcon focused={focused} icon={icons.home} />
                  ),
                }}
              />
              <Tab.Screen
                name="Transactions"
                component={TransactionsScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <AnimatedTabIcon focused={focused} icon={icons.transactions} />
                  ),
                }}
              />
              <Tab.Screen
                name="Budget"
                component={BudgetScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <AnimatedTabIcon focused={focused} icon={icons.budget} />
                  ),
                }}
              />
              <Tab.Screen
                name="Analytics"
                component={AnalyticsScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <AnimatedTabIcon focused={focused} icon={icons.analytics} />
                  ),
                }}
              />
              <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                  tabBarIcon: ({ focused }) => (
                    <AnimatedTabIcon focused={focused} icon={icons.profile} />
                  ),
                }}
              />
            </Tab.Navigator>
          </View>
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  topSpacer: {
    height: 50,
    backgroundColor: '#000000',
  },
  topNavBar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    paddingTop: spacing.lg,
  },
  topNavTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  topNavTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  topNavIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  topNavIconActive: {
    opacity: 1,
  },
  topNavLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  topNavLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
});

export default AppNavigator;
