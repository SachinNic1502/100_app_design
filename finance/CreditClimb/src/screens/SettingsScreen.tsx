import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';

const SettingsScreen = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [monitoringEnabled, setMonitoringEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const settingsSections = [
    {
      title: 'Preferences',
      items: [
        { label: 'Notifications', enabled: notificationsEnabled, onToggle: setNotificationsEnabled, icon: icons.notification },
        { label: 'Score Monitoring', enabled: monitoringEnabled, onToggle: setMonitoringEnabled, icon: icons.shield },
        { label: 'Dark Mode', enabled: darkModeEnabled, onToggle: setDarkModeEnabled, icon: icons.settings },
      ],
    },
    {
      title: 'Data',
      items: [
        { label: 'Export History', enabled: false, onToggle: () => {}, icon: icons.download, isAction: true },
        { label: 'Clear History', enabled: false, onToggle: () => {}, icon: icons.delete, isAction: true },
      ],
    },
    {
      title: 'About',
      items: [
        { label: 'Version', enabled: false, onToggle: () => {}, icon: icons.info, isAction: true },
        { label: 'Privacy Policy', enabled: false, onToggle: () => {}, icon: icons.info, isAction: true },
        { label: 'Terms of Service', enabled: false, onToggle: () => {}, icon: icons.info, isAction: true },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card with gradient */}
        <LinearGradient 
          colors={[colors.primary, colors.primaryDark, colors.secondary]} 
          style={styles.profileSection}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.profileCard}>
            <View style={styles.profileAvatar}>
              <LinearGradient 
                colors={[colors.card + '60', colors.card + '30']}
                style={styles.avatarGradient}
              >
                <Text style={styles.avatarText}>CC</Text>
              </LinearGradient>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>CreditClimb User</Text>
              <Text style={styles.profileEmail}>user@creditclimb.app</Text>
            </View>
            <TouchableOpacity style={styles.profileEdit}>
              <Text style={styles.profileEditIcon}>{icons.edit}</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.profileStats}>
            <View style={styles.profileStat}>
              <View style={styles.profileStatIconContainer}>
                <Text style={styles.profileStatIcon}>{icons.user}</Text>
              </View>
              <Text style={styles.profileStatValue}>Pro</Text>
              <Text style={styles.profileStatLabel}>Plan</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <View style={styles.profileStatIconContainer}>
                <Text style={styles.profileStatIcon}>{icons.score}</Text>
              </View>
              <Text style={styles.profileStatValue}>Active</Text>
              <Text style={styles.profileStatLabel}>Status</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <View style={styles.profileStatIconContainer}>
                <Text style={styles.profileStatIcon}>{icons.success}</Text>
              </View>
              <Text style={styles.profileStatValue}>On</Text>
              <Text style={styles.profileStatLabel}>Monitoring</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Settings Groups */}
          {settingsSections.map((section, sectionIndex) => (
            <View key={section.title} style={styles.settingsGroup}>
              <Text style={styles.groupTitle}>{section.title}</Text>
              
              {section.items.map((item, itemIndex) => (
                <View key={item.label} style={styles.settingRow}>
                  <View style={styles.settingRowLeft}>
                    <View style={[styles.settingRowIcon, { backgroundColor: colors.primary + '15' }]}>
                      <Text style={styles.settingRowIconText}>{item.icon}</Text>
                    </View>
                    <Text style={styles.settingRowLabel}>{item.label}</Text>
                  </View>
                  {item.isAction ? (
                    <TouchableOpacity style={styles.actionButton}>
                      <Text style={styles.actionArrow}>{icons.arrowRight || '→'}</Text>
                    </TouchableOpacity>
                  ) : (
                    <Switch
                      value={item.enabled}
                      onValueChange={item.onToggle}
                      trackColor={{ false: colors.border, true: colors.primary }}
                      thumbColor={item.enabled ? colors.card : colors.card}
                    />
                  )}
                </View>
              ))}
            </View>
          ))}

          {/* App Info */}
          <View style={styles.appInfoCard}>
            <Text style={styles.appInfoTitle}>CreditClimb</Text>
            <Text style={styles.appInfoVersion}>Version 1.0.0</Text>
            <Text style={styles.appInfoBuild}>Build April 2026</Text>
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
  profileSection: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.lg,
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
    borderWidth: 3,
    borderColor: colors.card + '40',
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
    color: colors.textOnPrimary,
    marginBottom: spacing.xs,
  },
  profileEmail: {
    fontSize: fontSize.sm,
    color: colors.textOnPrimary + 'CC',
  },
  profileEdit: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card + '30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileEditIcon: {
    fontSize: 16,
    color: colors.textOnPrimary,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.card + '40',
  },
  profileStat: {
    alignItems: 'center',
  },
  profileStatIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.card + '30',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  profileStatIcon: {
    fontSize: 18,
  },
  profileStatValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
    marginBottom: spacing.xs,
  },
  profileStatLabel: {
    fontSize: fontSize.xs,
    color: colors.textOnPrimary + 'CC',
  },
  profileStatDivider: {
    width: 1,
    backgroundColor: colors.card + '40',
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
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadiusXL,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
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
  actionButton: {
    padding: spacing.sm,
  },
  actionArrow: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  appInfoCard: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadiusXL,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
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
});

export default SettingsScreen;
