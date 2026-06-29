import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type MainStackParamList = {
  MainTabs: undefined;
  Settings: undefined;
  Notifications: undefined;
  Reports: undefined;
  CustomerManagement: undefined;
};

type NavigationProp = StackNavigationProp<MainStackParamList>;

export const ProfileScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const userProfile = {
    name: 'Business Owner',
    email: 'owner@cashcalc.com',
    phone: '+91 98765 43210',
    businessName: 'My Business Store',
    businessType: 'General Store',
    memberSince: '2023-01-15',
    subscription: 'Premium',
  };

  const menuItems = [
    {
      id: 'settings',
      title: 'Settings',
      subtitle: 'App preferences and configurations',
      icon: 'settings',
      onPress: () => navigation.navigate('Settings'),
    },
    {
      id: 'notifications',
      title: 'Notifications',
      subtitle: 'Manage alerts and reminders',
      icon: 'notifications',
      onPress: () => navigation.navigate('Notifications'),
    },
    {
      id: 'reports',
      title: 'Reports',
      subtitle: 'Business analytics and insights',
      icon: 'bar-chart',
      onPress: () => navigation.navigate('Reports'),
    },
    {
      id: 'customers',
      title: 'Customer Management',
      subtitle: 'Manage customer relationships',
      icon: 'people',
      onPress: () => navigation.navigate('CustomerManagement'),
    },
    {
      id: 'help',
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      icon: 'help',
      onPress: () => Alert.alert('Help', 'Opening help center...'),
    },
    {
      id: 'about',
      title: 'About',
      subtitle: 'App information and version',
      icon: 'info',
      onPress: () => Alert.alert('About', 'CashCalc v1.0.0\n\nSmart Cash & Business Management System'),
    },
  ];

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Open profile editing form?');
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => console.log('Signing out...') },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header with Profile */}
      <LinearGradient
        colors={theme.colors.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.profileHeader}>
          <View style={styles.profileInfo}>
            <View style={[styles.avatar, { backgroundColor: theme.colors.background }]}>
              <Icon name="person" size={40} color={theme.colors.primary} />
            </View>
            <View style={styles.profileText}>
              <Text style={[styles.userName, { color: theme.colors.background }]}>
                {userProfile.name}
              </Text>
              <Text style={[styles.userEmail, { color: theme.colors.background }]}>
                {userProfile.email}
              </Text>
              <View style={styles.badgeContainer}>
                <View style={[styles.badge, { backgroundColor: theme.colors.background }]}>
                  <Text style={[styles.badgeText, { color: theme.colors.primary }]}>
                    {userProfile.subscription}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <TouchableOpacity onPress={handleEditProfile}>
            <Icon name="edit" size={20} color={theme.colors.background} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Business Information */}
      <Card padding={20} margin={16} radius={16}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Business Information
        </Text>
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
              Business Name
            </Text>
            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
              {userProfile.businessName}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
              Business Type
            </Text>
            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
              {userProfile.businessType}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
              Phone
            </Text>
            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
              {userProfile.phone}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={[styles.infoLabel, { color: theme.colors.textSecondary }]}>
              Member Since
            </Text>
            <Text style={[styles.infoValue, { color: theme.colors.text }]}>
              {userProfile.memberSince}
            </Text>
          </View>
        </View>
      </Card>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuItem, { backgroundColor: theme.colors.card }]}
            onPress={item.onPress}
          >
            <View style={styles.menuLeft}>
              <View style={[styles.menuIcon, { backgroundColor: theme.colors.primary + '20' }]}>
                <Icon name={item.icon} size={24} color={theme.colors.primary} />
              </View>
              <View style={styles.menuText}>
                <Text style={[styles.menuTitle, { color: theme.colors.text }]}>
                  {item.title}
                </Text>
                <Text style={[styles.menuSubtitle, { color: theme.colors.textSecondary }]}>
                  {item.subtitle}
                </Text>
              </View>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Sign Out Button */}
      <View style={styles.signOutSection}>
        <Button
          title="Sign Out"
          onPress={handleSignOut}
          variant="outline"
          icon={<Icon name="logout" size={20} color={theme.colors.error} />}
          style={{ borderColor: theme.colors.error }}
        />
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileText: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 8,
  },
  badgeContainer: {
    flexDirection: 'row',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  infoGrid: {
    gap: 16,
  },
  infoItem: {
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#A1A1AA',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  menuSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
  },
  signOutSection: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});
