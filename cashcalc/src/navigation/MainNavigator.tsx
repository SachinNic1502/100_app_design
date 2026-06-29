import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Import screens
import { DashboardScreen } from '../screens/main/DashboardScreen';
import { BillingScreen } from '../screens/billing/BillingScreen';
import { LedgerScreen } from '../screens/ledger/LedgerScreen';
import { InventoryScreen } from '../screens/inventory/InventoryScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { SettingsScreen } from '../screens/profile/SettingsScreen';
import { NotificationsScreen } from '../screens/notifications/NotificationsScreen';
import { ReportsScreen } from '../screens/reports/ReportsScreen';
import { CustomerManagementScreen } from '../screens/crm/CustomerManagementScreen';
import { LedgerDetailsScreen } from '../screens/ledger/LedgerDetailsScreen';
import { ProductDetailsScreen } from '../screens/inventory/ProductDetailsScreen';
import { CashCounterScreen } from '../screens/cash/CashCounterScreen';
import { ExpenseScreen } from '../screens/expense/ExpenseScreen';
import { EmployeeDashboardScreen } from '../screens/staff/EmployeeDashboardScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Dashboard':
              iconName = 'dashboard';
              break;
            case 'Billing':
              iconName = 'receipt';
              break;
            case 'Ledger':
              iconName = 'account-balance';
              break;
            case 'Inventory':
              iconName = 'inventory';
              break;
            case 'Profile':
              iconName = 'person';
              break;
            default:
              iconName = 'help';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FACC15',
        tabBarInactiveTintColor: '#A1A1AA',
        tabBarStyle: {
          backgroundColor: '#141419',
          borderTopColor: '#27272A',
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: '#141419',
          borderBottomColor: '#27272A',
          borderBottomWidth: 1,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen name="Billing" component={BillingScreen} />
      <Tab.Screen name="Ledger" component={LedgerScreen} />
      <Tab.Screen name="Inventory" component={InventoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// Create stack navigators for each tab that needs sub-navigation
const LedgerStackNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="LedgerList" 
      component={LedgerScreen} 
      options={{ title: 'Customer Ledger', headerShown: false }}
    />
    <Stack.Screen 
      name="LedgerDetails" 
      component={LedgerDetailsScreen} 
      options={{ title: 'Ledger Details' }}
    />
  </Stack.Navigator>
);

const InventoryStackNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="InventoryList" 
      component={InventoryScreen} 
      options={{ title: 'Inventory', headerShown: false }}
    />
    <Stack.Screen 
      name="ProductDetails" 
      component={ProductDetailsScreen} 
      options={{ title: 'Product Details' }}
    />
  </Stack.Navigator>
);

const ProfileStackNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="ProfileMain" 
      component={ProfileScreen} 
      options={{ title: 'Profile', headerShown: false }}
    />
    <Stack.Screen 
      name="Settings" 
      component={SettingsScreen} 
      options={{ title: 'Settings' }}
    />
    <Stack.Screen 
      name="Notifications" 
      component={NotificationsScreen} 
      options={{ title: 'Notifications' }}
    />
    <Stack.Screen 
      name="Reports" 
      component={ReportsScreen} 
      options={{ title: 'Reports' }}
    />
    <Stack.Screen 
      name="CustomerManagement" 
      component={CustomerManagementScreen} 
      options={{ title: 'Customer Management' }}
    />
  </Stack.Navigator>
);

export const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="LedgerStack" component={LedgerStackNavigator} />
      <Stack.Screen name="InventoryStack" component={InventoryStackNavigator} />
      <Stack.Screen name="ProfileStack" component={ProfileStackNavigator} />
      <Stack.Screen 
        name="CashCounter" 
        component={CashCounterScreen} 
        options={{ title: 'Cash Counter' }}
      />
      <Stack.Screen 
        name="ExpenseManagement" 
        component={ExpenseScreen} 
        options={{ title: 'Expense Management' }}
      />
      <Stack.Screen 
        name="EmployeeDashboard" 
        component={EmployeeDashboardScreen} 
        options={{ title: 'Employee Dashboard' }}
      />
    </Stack.Navigator>
  );
};
