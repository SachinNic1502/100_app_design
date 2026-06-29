import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout } from '../constants/responsive';
import TextIcon from '../components/TextIcon';
import StorageService from '../services/StorageService';

const { width } = Dimensions.get('window');

const ProfileScreen = ({ navigation }) => {
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [userProfile, setUserProfile] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const profile = await StorageService.getUserProfile();
      setUserProfile(profile);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    // Handle logout logic here
    console.log('Logout pressed');
  };

  const profileData = userProfile || {
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    age: 28,
    height: "5'6\"",
    weight: '150 lbs',
    goal: 'Weight Loss',
    activityLevel: 'Moderate',
    dailyCalories: 2000,
  };

  const menuItems = [
    { id: 1, icon: icons.person, title: 'Personal Information', subtitle: 'Update your details' },
    { id: 2, icon: icons.fitnessCenter, title: 'Fitness Goals', subtitle: 'Set your targets' },
    { id: 3, icon: icons.restaurant, title: 'Dietary Preferences', subtitle: 'Allergies & restrictions' },
    { id: 4, icon: icons.notifications, title: 'Notifications', subtitle: 'Manage alerts', hasSwitch: true },
    { id: 5, icon: icons.download, title: 'Data Export', subtitle: 'Download your data' },
    { id: 6, icon: icons.security, title: 'Privacy', subtitle: 'Privacy settings' },
    { id: 7, icon: icons.help, title: 'Help & Support', subtitle: 'Get assistance' },
    { id: 8, icon: icons.info, title: 'About', subtitle: 'App version 1.0.0' },
    { id: 9, icon: icons.logout, title: 'Logout', subtitle: 'Sign out of your account', isDestructive: true },
  ];

  const renderMenuItem = (item) => (
    <TouchableOpacity 
      key={item.id} 
      style={[
        styles.menuItem,
        item.isDestructive && styles.menuItemDestructive
      ]}
      onPress={() => {
        if (item.id === 9) handleLogout();
        // Handle other menu items
      }}
    >
      <View style={styles.menuIcon}>
        <TextIcon 
          name={item.icon} 
          size={responsive.iconSize.md} 
          color={item.isDestructive ? colors.error : colors.primary} 
        />
      </View>
      <View style={styles.menuContent}>
        <Text style={[
          styles.menuTitle,
          item.isDestructive && styles.menuTitleDestructive
        ]}>
          {item.title}
        </Text>
        <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
      </View>
      <View style={styles.menuRight}>
        {item.hasSwitch ? (
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={colors.white}
          />
        ) : (
          <TextIcon 
            name={icons.chevronRight} 
            size={responsive.iconSize.md} 
            color={colors.textSecondary} 
          />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.profileHeader}
        >
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>SJ</Text>
            </View>
            <TouchableOpacity style={styles.editAvatarButton}>
              <TextIcon name={icons.camera} size={responsive.iconSize.sm} color={colors.white} />
            </TouchableOpacity>
          </View>
          <Text style={styles.profileName}>{profileData.name}</Text>
          <Text style={styles.profileEmail}>{profileData.email}</Text>
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{profileData.age}</Text>
            <Text style={styles.statLabel}>Age</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{profileData.height}</Text>
            <Text style={styles.statLabel}>Height</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{profileData.weight}</Text>
            <Text style={styles.statLabel}>Weight</Text>
          </View>
        </View>

        {/* Goals Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TextIcon name={icons.trendingUp} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.sectionTitle}>Current Goals</Text>
          </View>
          <View style={styles.goalsContainer}>
            <View style={styles.goalCard}>
              <TextIcon name={icons.trendingDown} size={responsive.iconSize.md} color={colors.secondary} />
              <View style={styles.goalInfo}>
                <Text style={styles.goalTitle}>Primary Goal</Text>
                <Text style={styles.goalValue}>{profileData.goal}</Text>
              </View>
            </View>
            <View style={styles.goalCard}>
              <TextIcon name={icons.directionsRun} size={responsive.iconSize.md} color={colors.primary} />
              <View style={styles.goalInfo}>
                <Text style={styles.goalTitle}>Activity Level</Text>
                <Text style={styles.goalValue}>{profileData.activityLevel}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TextIcon name={icons.settings} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.sectionTitle}>Settings</Text>
          </View>
          <View style={styles.menuContainer}>
            {menuItems.map(renderMenuItem)}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: responsive.spacing.xxl,
    paddingHorizontal: responsive.padding.container,
    borderBottomLeftRadius: responsive.dimensions.xxlBorderRadius,
    borderBottomRightRadius: responsive.dimensions.xxlBorderRadius,
    ...layout.shadowLarge,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: responsive.spacing.md,
  },
  avatar: {
    width: responsive.dimensions.avatarSize,
    height: responsive.dimensions.avatarSize,
    borderRadius: responsive.dimensions.avatarSize / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: responsive.dimensions.buttonHeight / 2,
    height: responsive.dimensions.buttonHeight / 2,
    borderRadius: responsive.dimensions.buttonHeight / 4,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
    ...layout.shadow,
  },
  profileName: {
    fontSize: responsive.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: responsive.spacing.xs,
  },
  profileEmail: {
    fontSize: responsive.fontSize.base,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surface,
    marginHorizontal: responsive.padding.container,
    marginTop: responsive.spacing.lg,
    paddingVertical: responsive.padding.xlarge,
    borderRadius: responsive.dimensions.borderRadius,
    ...layout.shadow,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    marginTop: responsive.spacing.xs,
  },
  statDivider: {
    width: 1,
    height: responsive.verticalScale(40),
    backgroundColor: colors.border,
  },
  section: {
    marginHorizontal: responsive.padding.container,
    marginTop: responsive.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.spacing.md,
  },
  sectionTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: responsive.spacing.sm,
  },
  goalsContainer: {
    gap: responsive.spacing.md,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: responsive.padding.large,
    borderRadius: responsive.dimensions.borderRadius,
    ...layout.shadow,
  },
  goalInfo: {
    marginLeft: responsive.spacing.md,
  },
  goalTitle: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: responsive.spacing.xs,
  },
  goalValue: {
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  menuContainer: {
    backgroundColor: colors.surface,
    borderRadius: responsive.dimensions.borderRadius,
    ...layout.shadow,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: responsive.padding.large,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemDestructive: {
    borderBottomColor: 'transparent',
  },
  menuIcon: {
    width: responsive.dimensions.buttonHeight / 1.5,
    height: responsive.dimensions.buttonHeight / 1.5,
    borderRadius: responsive.dimensions.buttonHeight / 3,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContent: {
    flex: 1,
    marginLeft: responsive.spacing.md,
  },
  menuTitle: {
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: responsive.spacing.xs,
  },
  menuTitleDestructive: {
    color: colors.error,
  },
  menuSubtitle: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
  },
  menuRight: {
    alignItems: 'center',
  },
});

export default ProfileScreen;
