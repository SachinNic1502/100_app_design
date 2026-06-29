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
  const [autoDetectEnabled, setAutoDetectEnabled] = useState(true);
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
        { label: 'Billing Reminders', enabled: true, onToggle: () => {}, icon: icons.calendar, isAction: false },
        { label: 'Usage Alerts', enabled: true, onToggle: () => {}, icon: icons.warning, isAction: false },
      ],
    },
    {
      title: 'Detection',
      items: [
        { label: 'Auto-Detect Subscriptions', enabled: autoDetectEnabled, onToggle: setAutoDetectEnabled, icon: icons.search, isAction: false },
        { label: 'Bank Sync', enabled: false, onToggle: () => {}, icon: icons.card, isAction: false },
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
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient 
          colors={[colors.primary, colors.accent, colors.primaryDark]} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.headerTop}>
              <Text style={styles.greeting}>Settings</Text>
              <Text style={styles.name}>Preferences</Text>
            </View>
            <Text style={styles.subtitle}>Customize your experience</Text>
          </Animated.View>
          
          {/* Quick Stats */}
          <Animated.View style={[styles.headerStats, { opacity: fadeAnim }]}>
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.bell}</Text>
              </View>
              <Text style={styles.headerStatValue}>{notificationsEnabled ? 'On' : 'Off'}</Text>
              <Text style={styles.headerStatLabel}>Notifications</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.search}</Text>
              </View>
              <Text style={styles.headerStatValue}>{autoDetectEnabled ? 'On' : 'Off'}</Text>
              <Text style={styles.headerStatLabel}>Auto-Detect</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.settings}</Text>
              </View>
              <Text style={styles.headerStatValue}>{darkModeEnabled ? 'On' : 'Off'}</Text>
              <Text style={styles.headerStatLabel}>Dark Mode</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {settingsSections.map((section, sectionIndex) => (
            <View key={section.title} style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  <Text style={styles.sectionSubtitle}>{section.items.length} items</Text>
                </View>
              </View>
              <View style={styles.sectionCards}>
                {section.items.map((item, itemIndex) => (
                  <View 
                    key={item.label} 
                    style={[styles.settingCard, itemIndex === 0 && styles.settingCardFirst]}
                  >
                    <View style={styles.settingLeft}>
                      <View style={styles.settingIconWrapper}>
                        <Text style={styles.settingIcon}>{item.icon}</Text>
                      </View>
                      <Text style={styles.settingLabel}>{item.label}</Text>
                    </View>
                    {item.isAction ? (
                      <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionButtonText}>{icons.forward}</Text>
                      </TouchableOpacity>
                    ) : (
                      <Switch
                        value={item.enabled}
                        onValueChange={item.onToggle}
                        trackColor={{ false: colors.border, true: colors.secondary }}
                        thumbColor={item.enabled ? colors.card : colors.card}
                      />
                    )}
                  </View>
                ))}
              </View>
            </View>
          ))}

          {/* About */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>About</Text>
                <Text style={styles.sectionSubtitle}>App info</Text>
              </View>
            </View>
            <View style={styles.aboutCard}>
              <View style={styles.aboutItem}>
                <Text style={styles.aboutLabel}>Version</Text>
                <Text style={styles.aboutValue}>1.0.0</Text>
              </View>
              <View style={styles.aboutDivider} />
              <View style={styles.aboutItem}>
                <Text style={styles.aboutLabel}>Build</Text>
                <Text style={styles.aboutValue}>April 2026</Text>
              </View>
            </View>
          </View>

          {/* Logout */}
          <TouchableOpacity style={styles.logoutButton}>
            <LinearGradient colors={[colors.danger, colors.danger]} style={styles.logoutGradient}>
              <Text style={styles.logoutText}>Log Out</Text>
            </LinearGradient>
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
  header: {
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  headerTop: {
    marginBottom: spacing.sm,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  headerStat: {
    alignItems: 'center',
  },
  statIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  statIcon: {
    fontSize: 18,
  },
  headerStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  headerStatLabel: {
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.7)',
  },
  headerDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  greeting: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.xs,
  },
  name: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.7)',
  },
  content: {
    padding: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitleRow: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  sectionCards: {
    gap: spacing.sm,
  },
  settingCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...layout.shadow,
  },
  settingCardFirst: {
    marginTop: 0,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  settingIcon: {
    fontSize: 20,
  },
  settingLabel: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  actionButton: {
    padding: spacing.sm,
  },
  actionButtonText: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  aboutCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    ...layout.shadow,
  },
  aboutItem: {
    alignItems: 'center',
  },
  aboutLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  aboutValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  aboutDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  logoutButton: {
    marginBottom: spacing.xl,
  },
  logoutGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default SettingsScreen;
