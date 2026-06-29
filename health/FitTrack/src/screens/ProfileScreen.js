import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWorkoutStore } from '../store/workoutStore';
import TextIcon from '../components/TextIcon';

const ProfileScreen = () => {
  const { restTimeDefault, soundEnabled, setRestTime } = useWorkoutStore();
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  // Animation values
  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Header animation
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Content animation with delay
    Animated.timing(contentAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const menuItems = [
    { icon: icons.person, title: 'Edit Profile', subtitle: 'Personal information' },
    { icon: icons.settings, title: 'Workout Settings', subtitle: 'Preferences & defaults' },
    { icon: icons.bell, title: 'Notifications', subtitle: 'Manage alerts' },
    { icon: icons.help, title: 'Help & Support', subtitle: 'FAQ and contact' },
    { icon: icons.info, title: 'About', subtitle: 'App version and info' },
  ];

  const restTimeOptions = [30, 45, 60, 90, 120];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <Animated.View style={[
          styles.header,
          {
            opacity: headerAnim,
            transform: [{ translateY: headerAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [-30, 0]
            }) }]
          }
        ]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <Text style={styles.name}>Fitness Enthusiast</Text>
          <Text style={styles.email}>user@fittrack.com</Text>
        </Animated.View>

        {/* Stats */}
        <Animated.View style={[
          styles.statsContainer,
          {
            opacity: headerAnim,
            transform: [{ scale: headerAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.9, 1]
            }) }]
          }
        ]}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>156</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>48</Text>
            <Text style={styles.statLabel}>Hours</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>PRs</Text>
          </View>
        </Animated.View>

        {/* Rest Timer Settings */}
        <Animated.View style={[
          styles.section,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Rest Timer</Text>
          <View style={styles.restTimeContainer}>
            {restTimeOptions.map(seconds => (
              <TouchableOpacity
                key={seconds}
                style={[
                  styles.restTimeButton,
                  restTimeDefault === seconds && styles.restTimeButtonActive,
                ]}
                onPress={() => setRestTime(seconds)}
              >
                <Text style={[
                  styles.restTimeText,
                  restTimeDefault === seconds && styles.restTimeTextActive,
                ]}>
                  {seconds}s
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Preferences */}
        <Animated.View style={[
          styles.section,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.preferenceCard}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <TextIcon name={icons.bell} size={20} color={colors.primary} />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Notifications</Text>
                  <Text style={styles.preferenceSubtitle}>Workout reminders</Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={notifications ? colors.primary : colors.textMuted}
              />
            </View>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <TextIcon name={icons.sound} size={20} color={colors.primary} />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Sound Effects</Text>
                  <Text style={styles.preferenceSubtitle}>Timer & completion sounds</Text>
                </View>
              </View>
              <Switch
                value={soundEnabled}
                onValueChange={() => {}}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={soundEnabled ? colors.primary : colors.textMuted}
              />
            </View>
          </View>
        </Animated.View>

        {/* Menu */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.menuCard}>
            {menuItems.map((item, index) => (
              <TouchableOpacity key={index} style={styles.menuItem}>
                <View style={styles.menuIcon}>
                  <TextIcon name={item.icon} size={20} color={colors.primary} />
                </View>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                </View>
                <TextIcon name={icons.chevronRight} size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton}>
          <TextIcon name={icons.logout} size={20} color={colors.error} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    alignItems: 'center',
    padding: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: 48,
  },
  name: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  email: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  restTimeContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  restTimeButton: {
    flex: 1,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
    ...layout.shadow,
  },
  restTimeButtonActive: {
    backgroundColor: colors.primary,
  },
  restTimeText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  restTimeTextActive: {
    color: colors.surface,
  },
  preferenceCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  preferenceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  preferenceText: {
    marginLeft: spacing.md,
  },
  preferenceTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  preferenceSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  menuCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  menuTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  menuSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.error + '10',
    borderRadius: dimensions.borderRadius,
    gap: spacing.sm,
  },
  logoutText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.error,
  },
});

export default ProfileScreen;
