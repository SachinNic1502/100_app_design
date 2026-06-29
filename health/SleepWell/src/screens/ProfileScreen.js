import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useSleepStore } from '../store/sleepStore';
import TextIcon from '../components/TextIcon';

const ProfileScreen = ({ navigation }) => {
  const { 
    sleepGoal, 
    bedtimeGoal, 
    wakeTimeGoal, 
    alarmEnabled,
    soundEnabled,
    setSleepGoal,
    setBedtimeGoal,
    setWakeTimeGoal,
    toggleAlarm,
    toggleSound,
  } = useSleepStore();

  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [dataSharing, setDataSharing] = React.useState(false);

  // Animation values
  const headerAnim = useRef(new Animated.Value(0)).current;
  const statsAnim = useRef(new Animated.Value(0)).current;
  const settingsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Header animation
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Stats animation with delay
    Animated.timing(statsAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    // Settings animation with delay
    Animated.timing(settingsAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const menuItems = [
    { icon: icons.person, title: 'Edit Profile', subtitle: 'Personal information' },
    { icon: icons.settings, title: 'Sleep Settings', subtitle: 'Advanced preferences' },
    { icon: icons.bell, title: 'Notifications', subtitle: 'Manage alerts' },
    { icon: icons.help, title: 'Help & Support', subtitle: 'FAQ and contact' },
    { icon: icons.info, title: 'About', subtitle: 'App version and info' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[
            styles.headerContent,
            {
              opacity: headerAnim,
              transform: [{ translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-30, 0]
              }) }]
            }
          ]}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>😴</Text>
            </View>
            <Text style={styles.name}>Sleep Enthusiast</Text>
            <Text style={styles.email}>user@sleepwell.com</Text>
          </Animated.View>
        </LinearGradient>

        {/* Sleep Stats */}
        <Animated.View style={[
          styles.section,
          {
            opacity: statsAnim,
            transform: [{ translateY: statsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Your Sleep Stats</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>8.2h</Text>
              <Text style={styles.statLabel}>Avg Sleep</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>4.2</Text>
              <Text style={styles.statLabel}>Avg Quality</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>28</Text>
              <Text style={styles.statLabel}>Nights Tracked</Text>
            </View>
          </View>
        </Animated.View>

        {/* Sleep Goals */}
        <Animated.View style={[
          styles.section,
          {
            opacity: statsAnim,
            transform: [{ translateY: statsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Sleep Goals</Text>
          <View style={styles.goalsCard}>
            <View style={styles.goalItem}>
              <View style={styles.goalInfo}>
                <TextIcon name={icons.target} size={20} color={colors.primary} />
                <Text style={styles.goalTitle}>Sleep Duration</Text>
              </View>
              <Text style={styles.goalValue}>{sleepGoal} hours</Text>
            </View>
            <View style={styles.goalItem}>
              <View style={styles.goalInfo}>
                <TextIcon name={icons.moon} size={20} color={colors.primary} />
                <Text style={styles.goalTitle}>Bedtime Goal</Text>
              </View>
              <Text style={styles.goalValue}>{bedtimeGoal}</Text>
            </View>
            <View style={styles.goalItem}>
              <View style={styles.goalInfo}>
                <TextIcon name={icons.sun} size={20} color={colors.primary} />
                <Text style={styles.goalTitle}>Wake Time Goal</Text>
              </View>
              <Text style={styles.goalValue}>{wakeTimeGoal}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Preferences */}
        <Animated.View style={[
          styles.section,
          {
            opacity: settingsAnim,
            transform: [{ translateY: settingsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.preferencesCard}>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <TextIcon name={icons.bell} size={20} color={colors.primary} />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Notifications</Text>
                  <Text style={styles.preferenceSubtitle}>Sleep reminders</Text>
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
                <TextIcon name={icons.sounds} size={20} color={colors.primary} />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Sleep Sounds</Text>
                  <Text style={styles.preferenceSubtitle}>Default enabled</Text>
                </View>
              </View>
              <Switch
                value={soundEnabled}
                onValueChange={toggleSound}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={soundEnabled ? colors.primary : colors.textMuted}
              />
            </View>
            
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <TextIcon name={icons.alarm} size={20} color={colors.primary} />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Smart Alarm</Text>
                  <Text style={styles.preferenceSubtitle}>Wake during light sleep</Text>
                </View>
              </View>
              <Switch
                value={alarmEnabled}
                onValueChange={toggleAlarm}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={alarmEnabled ? colors.primary : colors.textMuted}
              />
            </View>
            
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <TextIcon name={icons.moon} size={20} color={colors.primary} />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Dark Mode</Text>
                  <Text style={styles.preferenceSubtitle}>Easier on the eyes</Text>
                </View>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={darkMode ? colors.primary : colors.textMuted}
              />
            </View>
            
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceInfo}>
                <TextIcon name={icons.share} size={20} color={colors.primary} />
                <View style={styles.preferenceText}>
                  <Text style={styles.preferenceTitle}>Data Sharing</Text>
                  <Text style={styles.preferenceSubtitle}>Share sleep analytics</Text>
                </View>
              </View>
              <Switch
                value={dataSharing}
                onValueChange={setDataSharing}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={dataSharing ? colors.primary : colors.textMuted}
              />
            </View>
          </View>
        </Animated.View>

        {/* Menu */}
        <Animated.View style={[
          styles.section,
          {
            opacity: settingsAnim,
            transform: [{ translateY: settingsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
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
                <TextIcon name={icons.chevronRight} size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* App Info */}
        <Animated.View style={[
          styles.section,
          {
            opacity: settingsAnim,
            transform: [{ translateY: settingsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <View style={styles.appInfoCard}>
            <TextIcon name={icons.moon} size={48} color={colors.primary} />
            <Text style={styles.appName}>SleepWell</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
            <Text style={styles.appDescription}>
              Your personal sleep companion for better rest and recovery
            </Text>
            <TouchableOpacity style={styles.rateButton}>
              <TextIcon name={icons.star} size={16} color={colors.textLight} />
              <Text style={styles.rateButtonText}>Rate SleepWell</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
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
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContent: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: 40,
  },
  name: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textLight,
    marginBottom: spacing.xs,
  },
  email: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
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
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  goalsCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  goalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  goalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalTitle: {
    marginLeft: spacing.md,
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  goalValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.primary,
  },
  preferencesCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  preferenceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  preferenceText: {
    marginLeft: spacing.md,
    flex: 1,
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
    padding: spacing.lg,
    ...layout.shadow,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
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
  appInfoCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  appName: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  appVersion: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  appDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 20,
  },
  rateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: dimensions.borderRadius,
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  rateButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textLight,
  },
});

export default ProfileScreen;
