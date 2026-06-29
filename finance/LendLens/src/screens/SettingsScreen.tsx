import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';

const SettingsScreen = () => {
  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: icons.user, label: 'Profile', value: 'Edit profile' },
        { icon: icons.bell, label: 'Notifications', value: 'On' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: icons.search, label: 'Currency', value: 'USD' },
        { icon: icons.calendar, label: 'Date Format', value: 'MM/DD/YYYY' },
      ],
    },
    {
      title: 'Data',
      items: [
        { icon: icons.download, label: 'Export Data', value: 'CSV' },
        { icon: icons.delete, label: 'Clear All Data', value: 'Clear' },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryDark, colors.secondary]} style={styles.header}>
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>LL</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>LendLens User</Text>
              <Text style={styles.profileEmail}>user@lendlens.app</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {settingsSections.map((section, index) => (
            <View key={index} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.items.map((item, itemIndex) => (
                <View key={itemIndex} style={styles.settingRow}>
                  <Text style={styles.settingIcon}>{item.icon}</Text>
                  <Text style={styles.settingLabel}>{item.label}</Text>
                  <Text style={styles.settingValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          ))}

          <View style={styles.appInfo}>
            <Text style={styles.appInfoTitle}>LendLens</Text>
            <Text style={styles.appInfoVersion}>Version 1.0.0</Text>
            <Text style={styles.appInfoBuild}>Build 1</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.xl, paddingBottom: spacing.xxl },
  profileCard: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.card + '40', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: colors.card + '40' },
  avatarText: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.textOnPrimary },
  profileInfo: { marginLeft: spacing.md },
  profileName: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textOnPrimary },
  profileEmail: { fontSize: fontSize.sm, color: colors.textOnPrimary + 'CC' },
  content: { padding: spacing.lg },
  section: { marginBottom: spacing.xl },
  sectionTitle: { fontSize: fontSize.base, fontWeight: 'bold', color: colors.textSecondary, marginBottom: spacing.md, textTransform: 'uppercase' },
  settingRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border },
  settingIcon: { fontSize: 20, marginRight: spacing.md },
  settingLabel: { flex: 1, fontSize: fontSize.base, color: colors.textPrimary },
  settingValue: { fontSize: fontSize.sm, color: colors.textSecondary },
  appInfo: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.xl, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  appInfoTitle: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.textPrimary },
  appInfoVersion: { fontSize: fontSize.sm, color: colors.textSecondary },
  appInfoBuild: { fontSize: fontSize.xs, color: colors.textTertiary },
});

export default SettingsScreen;
