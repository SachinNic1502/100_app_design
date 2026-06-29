import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Animated, Text } from 'react-native';

import { colors, spacing } from '../constants/theme';
import { icons } from '../constants/icons';
import TextIcon from '../components/TextIcon';

// Import screens (will create these next)
import HomeScreen from '../screens/HomeScreen';
import TrackerScreen from '../screens/TrackerScreen';
import AnalysisScreen from '../screens/AnalysisScreen';
import SoundsScreen from '../screens/SoundsScreen';
import TipsScreen from '../screens/TipsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TabIcon = ({ focused, name, size, color }) => {
  const scaleAnim = React.useRef(new Animated.Value(focused ? 1 : 0.8)).current;
  
  React.useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: focused ? 1 : 0.8,
      friction: 8,
      tension: 100,
      useNativeDriver: true,
    }).start();
  }, [focused]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TextIcon name={name} size={size} color={color} />
    </Animated.View>
  );
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => (
          <TabIcon 
            focused={focused} 
            name={getTabIconName(route.name)} 
            size={size} 
            color={color}
          />
        ),
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        header: ({ route, options }) => (
          <LinearGradient 
            colors={[colors.primary, colors.primaryDark]} 
            style={{ 
              flexDirection: 'row', 
              alignItems: 'center', 
              justifyContent: 'center',
              paddingTop: 50,
              paddingBottom: 16,
            }}
          >
            <TextIcon name={getTabIconName(route.name)} size={24} color="#FFFFFF" />
            <Text style={{ 
              marginLeft: 8, 
              fontSize: 18, 
              fontWeight: 'bold', 
              color: '#FFFFFF' 
            }}>
              {options.title || route.name}
            </Text>
          </LinearGradient>
        ),
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'SleepWell' }}
      />
      <Tab.Screen 
        name="Tracker" 
        component={TrackerScreen} 
        options={{ title: 'Tracker' }}
      />
      <Tab.Screen 
        name="Analysis" 
        component={AnalysisScreen} 
        options={{ title: 'Analysis' }}
      />
      <Tab.Screen 
        name="Sounds" 
        component={SoundsScreen} 
        options={{ title: 'Sounds' }}
      />
      <Tab.Screen 
        name="Tips" 
        component={TipsScreen} 
        options={{ title: 'Tips' }}
      />
    </Tab.Navigator>
  );
};

const getTabIconName = (routeName) => {
  const iconMap = {
    Home: icons.home,
    Tracker: icons.tracker,
    Analysis: icons.analysis,
    Sounds: icons.sounds,
    Tips: icons.tips,
  };
  return iconMap[routeName] || icons.home;
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
