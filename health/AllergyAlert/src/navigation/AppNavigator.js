import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';

import { colors, spacing } from '../constants/theme';
import { icons } from '../constants/icons';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import ScanScreen from '../screens/ScanScreen';
import AllergiesScreen from '../screens/AllergiesScreen';
import EmergencyScreen from '../screens/EmergencyScreen';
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

// Tab Navigator
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          
          switch (route.name) {
            case 'Home':
              iconName = icons.home;
              break;
            case 'Scan':
              iconName = icons.scan;
              break;
            case 'Allergies':
              iconName = icons.peanut;
              break;
            case 'Emergency':
              iconName = icons.emergency;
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
        options={{ title: 'AllergyAlert' }}
      />
      <Tab.Screen 
        name="Scan" 
        component={ScanScreen}
        options={{ title: 'Scan' }}
      />
      <Tab.Screen 
        name="Allergies" 
        component={AllergiesScreen}
        options={{ title: 'My Allergies' }}
      />
      <Tab.Screen 
        name="Emergency" 
        component={EmergencyScreen}
        options={{ title: 'Emergency' }}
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
