import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Switch,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useCycleStore } from '../store/cycleStore';

const ProfileScreen = ({ navigation }) => {
  const {
    profile,
    updateProfile,
    settings,
    updateSettings,
    resetData,
  } = useCycleStore();

  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState(profile);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const saveProfile = () => {
    updateProfile(formData);
    setModalVisible(false);
  };

  const openEditProfile = () => {
    setFormData(profile);
    setModalVisible(true);
  };

  const toggleSetting = (key) => {
    updateSettings({ [key]: !settings[key] });
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'This will permanently delete all your cycle data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetData();
            Alert.alert('Data Reset', 'All your data has been cleared.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatar}>{icons.profile}</Text>
            </View>
            <Text style={styles.userName}>{profile.name || 'User'}</Text>
            <Text style={styles.userInfo}>
              {profile.age ? `${profile.age} years old` : 'Set your age'}
            </Text>
            <TouchableOpacity style={styles.editButton} onPress={openEditProfile}>
              <Text style={styles.editIcon}>{icons.edit}</Text>
              <Text style={styles.editText}>Edit Profile</Text>
            </TouchableOpacity>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Cycle Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cycle Settings</Text>
            <View style={styles.settingsCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.period}</Text>
                  <View>
                    <Text style={styles.settingLabel}>Average Cycle Length</Text>
                    <Text style={styles.settingValue}>{profile.cycleLength} days</Text>
                  </View>
                </View>
              </View>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.menstruation}</Text>
                  <View>
                    <Text style={styles.settingLabel}>Period Length</Text>
                    <Text style={styles.settingValue}>{profile.periodLength} days</Text>
                  </View>
                </View>
              </View>
              <View style={[styles.settingRow, styles.settingRowLast]}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.ovulation}</Text>
                  <View>
                    <Text style={styles.settingLabel}>Luteal Phase</Text>
                    <Text style={styles.settingValue}>{profile.lutealPhaseLength} days</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Notification Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notifications</Text>
            <View style={styles.settingsCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.notification}</Text>
                  <Text style={styles.settingLabel}>Enable Notifications</Text>
                </View>
                <Switch
                  value={settings.notifications}
                  onValueChange={() => toggleSetting('notifications')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.notifications ? colors.surface : colors.textMuted}
                />
              </View>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.reminder}</Text>
                  <Text style={styles.settingLabel}>Period Reminder</Text>
                </View>
                <Switch
                  value={settings.periodReminderDays > 0}
                  onValueChange={() => toggleSetting('periodReminderDays')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.periodReminderDays > 0 ? colors.surface : colors.textMuted}
                />
              </View>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.fertility}</Text>
                  <Text style={styles.settingLabel}>Ovulation Reminder</Text>
                </View>
                <Switch
                  value={settings.ovulationReminder}
                  onValueChange={() => toggleSetting('ovulationReminder')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.ovulationReminder ? colors.surface : colors.textMuted}
                />
              </View>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.pill}</Text>
                  <Text style={styles.settingLabel}>Pill Reminder</Text>
                </View>
                <Switch
                  value={settings.pillReminder}
                  onValueChange={() => toggleSetting('pillReminder')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.pillReminder ? colors.surface : colors.textMuted}
                />
              </View>
              <View style={[styles.settingRow, styles.settingRowLast]}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.symptoms}</Text>
                  <Text style={styles.settingLabel}>Symptom Check-in</Text>
                </View>
                <Switch
                  value={settings.symptomReminder}
                  onValueChange={() => toggleSetting('symptomReminder')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.symptomReminder ? colors.surface : colors.textMuted}
                />
              </View>
            </View>
          </View>

          {/* Modes */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tracking Mode</Text>
            <View style={styles.modesCard}>
              <TouchableOpacity
                style={[styles.modeButton, profile.pregnancyMode && styles.modeButtonActive]}
                onPress={() => updateProfile({ pregnancyMode: !profile.pregnancyMode })}
              >
                <Text style={styles.modeIcon}>{icons.pregnancy}</Text>
                <Text style={[styles.modeText, profile.pregnancyMode && styles.modeTextActive]}>
                  Pregnancy Mode
                </Text>
                {profile.pregnancyMode && <Text style={styles.modeCheck}>{icons.check}</Text>}
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modeButton, profile.tryingToConceive && styles.modeButtonActive]}
                onPress={() => updateProfile({ tryingToConceive: !profile.tryingToConceive })}
              >
                <Text style={styles.modeIcon}>{icons.baby}</Text>
                <Text style={[styles.modeText, profile.tryingToConceive && styles.modeTextActive]}>
                  Trying to Conceive
                </Text>
                {profile.tryingToConceive && <Text style={styles.modeCheck}>{icons.check}</Text>}
              </TouchableOpacity>
            </View>
          </View>

          {/* Quick Links */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Links</Text>
            <View style={styles.linksCard}>
              <TouchableOpacity style={styles.linkRow}>
                <View style={styles.linkLeft}>
                  <Text style={styles.linkIcon}>{icons.info}</Text>
                  <Text style={styles.linkText}>About Cycle Tracking</Text>
                </View>
                <Text style={styles.linkArrow}>›</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.linkRow}>
                <View style={styles.linkLeft}>
                  <Text style={styles.linkIcon}>{icons.help}</Text>
                  <Text style={styles.linkText}>Help & Support</Text>
                </View>
                <Text style={styles.linkArrow}>›</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.linkRow}>
                <View style={styles.linkLeft}>
                  <Text style={styles.linkIcon}>{icons.shield}</Text>
                  <Text style={styles.linkText}>Privacy Policy</Text>
                </View>
                <Text style={styles.linkArrow}>›</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Data Management */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Data Management</Text>
            <TouchableOpacity style={styles.dangerButton} onPress={handleResetData}>
              <Text style={styles.dangerIcon}>{icons.delete}</Text>
              <Text style={styles.dangerText}>Reset All Data</Text>
            </TouchableOpacity>
          </View>

          {/* App Info */}
          <View style={styles.appInfoSection}>
            <Text style={styles.appName}>CycleTrack</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
            <Text style={styles.appCopyright}>© 2026 Health & Wellness Suite</Text>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TouchableOpacity onPress={saveProfile}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Name</Text>
              <TextInput
                style={styles.formInput}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholder="Your name"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Age</Text>
              <TextInput
                style={styles.formInput}
                value={formData.age?.toString()}
                onChangeText={(text) => setFormData({ ...formData, age: parseInt(text) || null })}
                placeholder="Your age"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Average Cycle Length (days)</Text>
              <TextInput
                style={styles.formInput}
                value={formData.cycleLength?.toString()}
                onChangeText={(text) => setFormData({ ...formData, cycleLength: parseInt(text) || 28 })}
                placeholder="28"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Period Length (days)</Text>
              <TextInput
                style={styles.formInput}
                value={formData.periodLength?.toString()}
                onChangeText={(text) => setFormData({ ...formData, periodLength: parseInt(text) || 5 })}
                placeholder="5"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Luteal Phase Length (days)</Text>
              <TextInput
                style={styles.formInput}
                value={formData.lutealPhaseLength?.toString()}
                onChangeText={(text) => setFormData({ ...formData, lutealPhaseLength: parseInt(text) || 14 })}
                placeholder="14"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Last Period Date</Text>
              <TextInput
                style={styles.formInput}
                value={formData.lastPeriodDate}
                onChangeText={(text) => setFormData({ ...formData, lastPeriodDate: text })}
                placeholder="YYYY-MM-DD"
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatar: {
    fontSize: 50,
  },
  userName: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  userInfo: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.md,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  editIcon: {
    fontSize: 16,
    color: colors.surface,
    marginRight: spacing.xs,
  },
  editText: {
    fontSize: fontSize.sm,
    color: colors.surface,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  settingsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingRowLast: {
    borderBottomWidth: 0,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  settingLabel: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  settingValue: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  modesCard: {
    gap: spacing.md,
  },
  modeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: colors.border,
  },
  modeButtonActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  modeIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  modeText: {
    flex: 1,
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  modeTextActive: {
    color: colors.primary,
  },
  modeCheck: {
    fontSize: 20,
    color: colors.primary,
  },
  linksCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  linkLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  linkText: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  linkArrow: {
    fontSize: fontSize.xl,
    color: colors.textSecondary,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.error + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.error,
  },
  dangerIcon: {
    fontSize: 20,
    color: colors.error,
    marginRight: spacing.sm,
  },
  dangerText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.error,
  },
  appInfoSection: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  appName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  appVersion: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  appCopyright: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  cancelText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  modalTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  saveText: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: spacing.lg,
  },
  formSection: {
    marginBottom: spacing.lg,
  },
  formLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  formInput: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
});

export default ProfileScreen;
