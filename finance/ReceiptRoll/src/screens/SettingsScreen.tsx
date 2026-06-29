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
  const [autoBackupEnabled, setAutoBackupEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const settingsSections = [
    {
      title: 'Preferences',
      items: [
        { label: 'Notifications', enabled: notificationsEnabled, onToggle: setNotificationsEnabled, icon: icons.bell },
        { label: 'Auto Backup', enabled: autoBackupEnabled, onToggle: setAutoBackupEnabled, icon: icons.save },
        { label: 'Dark Mode', enabled: darkModeEnabled, onToggle: setDarkModeEnabled, icon: icons.settings },
      ],
    },
    {
      title: 'Data',
      items: [
        { label: 'Export Data', enabled: false, onToggle: () => {}, icon: icons.download, isAction: true },
        { label: 'Import Data', enabled: false, onToggle: () => {}, icon: icons.upload, isAction: true },
        { label: 'Clear Cache', enabled: false, onToggle: () => {}, icon: icons.delete, isAction: true },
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
          colors={[colors.primary, colors.primaryDark]} 
          style={styles.profileSection}
        >
          <View style={styles.profileCard}>
            <View style={styles.profileAvatar}>
              <View style={styles.avatarGradient}>
                <Text style={styles.avatarText}>RR</Text>
              </View>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>ReceiptRoll User</Text>
              <Text style={styles.profileEmail}>user@receiptroll.app</Text>
            </View>
            <TouchableOpacity style={styles.profileEdit}>
              <Text style={styles.profileEditIcon}>{icons.edit}</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.profileStats}>
            <View style={styles.profileStat}>
              <Text style={styles.profileStatIcon}>{icons.user}</Text>
              <Text style={styles.profileStatValue}>Pro</Text>
              <Text style={styles.profileStatLabel}>Plan</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatIcon}>{icons.calendar}</Text>
              <Text style={styles.profileStatValue}>2026</Text>
              <Text style={styles.profileStatLabel}>Year</Text>
            </View>
            <View style={styles.profileStatDivider} />
            <View style={styles.profileStat}>
              <Text style={styles.profileStatIcon}>{icons.success}</Text>
              <Text style={styles.profileStatValue}>Active</Text>
              <Text style={styles.profileStatLabel}>Status</Text>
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
                      <Text style={styles.actionArrow}>{icons.arrowRight}</Text>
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
            <Text style={styles.appInfoTitle}>ReceiptRoll</Text>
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
    backgroundColor: colors.card + '30',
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
    backgroundColor: colors.card + '20',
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
    borderTopColor: colors.card + '30',
  },
  profileStat: {
    alignItems: 'center',
  },
  profileStatIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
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
    backgroundColor: colors.card + '30',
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
  actionButton: {
    padding: spacing.sm,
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
