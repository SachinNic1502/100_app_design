import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';

const SettingsScreen = ({ navigation }: any) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const settingsSections = [
    {
      title: 'Notifications',
      items: [
        { label: 'Push Notifications', enabled: notificationsEnabled, onToggle: setNotificationsEnabled, icon: icons.bell, isAction: false },
        { label: 'Goal Reminders', enabled: true, onToggle: () => {}, icon: icons.calendar, isAction: false },
        { label: 'Milestone Alerts', enabled: true, onToggle: () => {}, icon: icons.trophy, isAction: false },
      ],
    },
    {
      title: 'Savings',
      items: [
        { label: 'Auto-Save', enabled: autoSaveEnabled, onToggle: setAutoSaveEnabled, icon: icons.piggyBank, isAction: false },
        { label: 'Round-up', enabled: true, onToggle: () => {}, icon: icons.coin, isAction: false },
      ],
    },
    {
      title: 'Appearance',
      items: [
        { label: 'Dark Mode', enabled: darkModeEnabled, onToggle: setDarkModeEnabled, icon: icons.settings, isAction: false },
      ],
    },
    {
      title: 'Data',
      items: [
        { label: 'Export Data', enabled: false, onToggle: () => {}, icon: icons.calendar, isAction: true },
        { label: 'Clear Cache', enabled: false, onToggle: () => {}, icon: icons.delete, isAction: true },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileSection}>
          <View style={styles.profileCard}>
            <View style={styles.profileAvatar}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.avatarGradient}>
                <Text style={styles.avatarText}>SS</Text>
              </LinearGradient>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>SaveSmart User</Text>
              <Text style={styles.profileEmail}>user@savesmart.app</Text>
            </View>
            <TouchableOpacity style={styles.profileEdit}>
              <Text style={styles.profileEditIcon}>{icons.edit}</Text>
            </TouchableOpacity>
          </View>
          
          {/* Profile Stats */}
          <View style={styles.profileStats}>
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>3</Text>
              <Text style={styles.profileStatLabel}>Goals</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>$245</Text>
              <Text style={styles.profileStatLabel}>Saved</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatValue}>85%</Text>
              <Text style={styles.profileStatLabel}>Progress</Text>
            </View>
          </View>
        </View>

        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Settings Groups */}
          <View style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>Preferences</Text>
            
            <View style={styles.settingRow}>
              <View style={styles.settingRowLeft}>
                <View style={[styles.settingRowIcon, { backgroundColor: colors.primary + '15' }]}>
                  <Text style={styles.settingRowIconText}>{icons.bell}</Text>
                </View>
                <Text style={styles.settingRowLabel}>Notifications</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={notificationsEnabled ? colors.card : colors.card}
              />
            </View>

            <View style={styles.settingRow}>
              <View style={styles.settingRowLeft}>
                <View style={[styles.settingRowIcon, { backgroundColor: colors.secondary + '15' }]}>
                  <Text style={styles.settingRowIconText}>{icons.piggyBank}</Text>
                </View>
                <Text style={styles.settingRowLabel}>Auto-Save</Text>
              </View>
              <Switch
                value={autoSaveEnabled}
                onValueChange={setAutoSaveEnabled}
                trackColor={{ false: colors.border, true: colors.secondary }}
                thumbColor={autoSaveEnabled ? colors.card : colors.card}
              />
            </View>

            <View style={styles.settingRow}>
              <View style={styles.settingRowLeft}>
                <View style={[styles.settingRowIcon, { backgroundColor: colors.accent + '15' }]}>
                  <Text style={styles.settingRowIconText}>{icons.settings}</Text>
                </View>
                <Text style={styles.settingRowLabel}>Dark Mode</Text>
              </View>
              <Switch
                value={darkModeEnabled}
                onValueChange={setDarkModeEnabled}
                trackColor={{ false: colors.border, true: colors.accent }}
                thumbColor={darkModeEnabled ? colors.card : colors.card}
              />
            </View>
          </View>

          <View style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>Savings Settings</Text>
            
            <TouchableOpacity style={styles.actionRow}>
              <View style={styles.settingRowLeft}>
                <View style={[styles.settingRowIcon, { backgroundColor: colors.success + '15' }]}>
                  <Text style={styles.settingRowIconText}>{icons.calendar}</Text>
                </View>
                <View style={styles.settingRowText}>
                  <Text style={styles.settingRowLabel}>Goal Reminders</Text>
                  <Text style={styles.settingRowSubtitle}>Enabled</Text>
                </View>
              </View>
              <Text style={styles.actionArrow}>{icons.forward}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionRow}>
              <View style={styles.settingRowLeft}>
                <View style={[styles.settingRowIcon, { backgroundColor: colors.investment + '15' }]}>
                  <Text style={styles.settingRowIconText}>{icons.trophy}</Text>
                </View>
                <View style={styles.settingRowText}>
                  <Text style={styles.settingRowLabel}>Milestone Alerts</Text>
                  <Text style={styles.settingRowSubtitle}>On completion</Text>
                </View>
              </View>
              <Text style={styles.actionArrow}>{icons.forward}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>Data & Privacy</Text>
            
            <TouchableOpacity style={styles.actionRow}>
              <View style={styles.settingRowLeft}>
                <View style={[styles.settingRowIcon, { backgroundColor: colors.textSecondary + '15' }]}>
                  <Text style={styles.settingRowIconText}>{icons.calendar}</Text>
                </View>
                <View style={styles.settingRowText}>
                  <Text style={styles.settingRowLabel}>Export Data</Text>
                  <Text style={styles.settingRowSubtitle}>Download your data</Text>
                </View>
              </View>
              <Text style={styles.actionArrow}>{icons.forward}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionRow}>
              <View style={styles.settingRowLeft}>
                <View style={[styles.settingRowIcon, { backgroundColor: colors.danger + '15' }]}>
                  <Text style={styles.settingRowIconText}>{icons.delete}</Text>
                </View>
                <View style={styles.settingRowText}>
                  <Text style={[styles.settingRowLabel, { color: colors.danger }]}>Clear Cache</Text>
                  <Text style={styles.settingRowSubtitle}>Free up storage</Text>
                </View>
              </View>
              <Text style={styles.actionArrow}>{icons.forward}</Text>
            </TouchableOpacity>
          </View>

          {/* App Info */}
          <View style={styles.appInfoCard}>
            <Text style={styles.appInfoTitle}>SaveSmart</Text>
            <Text style={styles.appInfoVersion}>Version 1.0.0</Text>
            <Text style={styles.appInfoBuild}>Build April 2026</Text>
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton}>
            <View style={styles.logoutContent}>
              <Text style={styles.logoutIcon}>{icons.delete}</Text>
              <Text style={styles.logoutText}>Sign Out</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  profileSection: {
    backgroundColor: colors.card,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusXL,
    borderBottomRightRadius: dimensions.borderRadiusXL,
    marginBottom: spacing.lg,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  profileAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: spacing.md,
  },
  avatarGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  profileEmail: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  profileEdit: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileEditIcon: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  profileStat: {
    alignItems: 'center',
  },
  profileStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  profileStatLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  profileStatDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  settingsGroup: {
    marginBottom: spacing.xl,
  },
  groupTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textSecondary,
    marginBottom: spacing.md,
    textTransform: 'uppercase',
  },
  settingRow: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  settingRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingRowIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  settingRowIconText: {
    fontSize: 20,
  },
  settingRowLabel: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  settingRowText: {
    flex: 1,
  },
  settingRowSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  actionRow: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  actionArrow: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  appInfoCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  appInfoTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  appInfoVersion: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  appInfoBuild: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  logoutButton: {
    backgroundColor: colors.danger + '10',
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutIcon: {
    fontSize: 20,
    marginRight: spacing.md,
    color: colors.danger,
  },
  logoutText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.danger,
  },
});

export default SettingsScreen;
