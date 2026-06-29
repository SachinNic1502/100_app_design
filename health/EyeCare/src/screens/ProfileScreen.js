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
import { useEyeStore } from '../store/eyeStore';

const ProfileScreen = ({ navigation }) => {
  const {
    profile,
    settings,
    updateProfile,
    updateSettings,
    resetData,
  } = useEyeStore();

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
      'This will permanently delete all your eye care data. Are you sure?',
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
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatar}>{icons.profile}</Text>
            </View>
            <Text style={styles.userName}>{profile.name || 'User'}</Text>
            <Text style={styles.userInfo}>Eye Care Enthusiast</Text>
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
          {/* Vision Profile */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Vision Profile</Text>
            <View style={styles.profileCard}>
              <View style={styles.profileRow}>
                <Text style={styles.profileIcon}>{icons.glasses}</Text>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileLabel}>Wears Glasses</Text>
                  <Text style={[styles.profileValue, profile.wearsGlasses && styles.profileValueActive]}>
                    {profile.wearsGlasses ? 'Yes' : 'No'}
                  </Text>
                </View>
              </View>
              <View style={styles.profileRow}>
                <Text style={styles.profileIcon}>{icons.contact}</Text>
                <View style={styles.profileInfo}>
                  <Text style={styles.profileLabel}>Wears Contacts</Text>
                  <Text style={[styles.profileValue, profile.wearsContacts && styles.profileValueActive]}>
                    {profile.wearsContacts ? 'Yes' : 'No'}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Break Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Break Settings</Text>
            <View style={styles.settingsCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.clock}</Text>
                  <View>
                    <Text style={styles.settingLabel}>Screen Time Limit</Text>
                    <Text style={styles.settingValue}>{profile.screenTimeLimit} min</Text>
                  </View>
                </View>
              </View>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.reminder}</Text>
                  <View>
                    <Text style={styles.settingLabel}>Reminder Interval</Text>
                    <Text style={styles.settingValue}>{profile.reminderInterval} min</Text>
                  </View>
                </View>
              </View>
              <View style={[styles.settingRow, styles.settingRowLast]}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.twenty}</Text>
                  <View>
                    <Text style={styles.settingLabel}>Break Duration</Text>
                    <Text style={styles.settingValue}>{profile.breakDuration} sec</Text>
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
                  <Text style={styles.settingIcon}>{icons.sound}</Text>
                  <Text style={styles.settingLabel}>Sound Alerts</Text>
                </View>
                <Switch
                  value={settings.soundEnabled}
                  onValueChange={() => toggleSetting('soundEnabled')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.soundEnabled ? colors.surface : colors.textMuted}
                />
              </View>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.vibration}</Text>
                  <Text style={styles.settingLabel}>Vibration</Text>
                </View>
                <Switch
                  value={settings.vibrationEnabled}
                  onValueChange={() => toggleSetting('vibrationEnabled')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.vibrationEnabled ? colors.surface : colors.textMuted}
                />
              </View>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.autoStartTimer}</Text>
                  <Text style={styles.settingLabel}>Auto-Start Timer</Text>
                </View>
                <Switch
                  value={settings.autoStartTimer}
                  onValueChange={() => toggleSetting('autoStartTimer')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.autoStartTimer ? colors.surface : colors.textMuted}
                />
              </View>
              <View style={[styles.settingRow, styles.settingRowLast]}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.tip}</Text>
                  <Text style={styles.settingLabel}>Show Tips</Text>
                </View>
                <Switch
                  value={settings.showTips}
                  onValueChange={() => toggleSetting('showTips')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.showTips ? colors.surface : colors.textMuted}
                />
              </View>
            </View>
          </View>

          {/* Quick Links */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Links</Text>
            <View style={styles.linksCard}>
              <TouchableOpacity style={styles.linkRow}>
                <View style={styles.linkLeft}>
                  <Text style={styles.linkIcon}>{icons.info}</Text>
                  <Text style={styles.linkText}>About Eye Care</Text>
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
            <Text style={styles.appName}>EyeCare</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
            <Text style={styles.appCopyright}>© 2026 Health & Wellness Suite</Text>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer} edges={['right', 'left', 'bottom']}>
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
              <TouchableOpacity
                style={[styles.toggleButton, formData.wearsGlasses && styles.toggleButtonActive]}
                onPress={() => setFormData({ ...formData, wearsGlasses: !formData.wearsGlasses })}
              >
                <Text style={styles.toggleIcon}>{icons.glasses}</Text>
                <Text style={[styles.toggleText, formData.wearsGlasses && styles.toggleTextActive]}>
                  Wears Glasses
                </Text>
                <Text style={styles.toggleCheck}>{formData.wearsGlasses ? icons.check : ''}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formSection}>
              <TouchableOpacity
                style={[styles.toggleButton, formData.wearsContacts && styles.toggleButtonActive]}
                onPress={() => setFormData({ ...formData, wearsContacts: !formData.wearsContacts })}
              >
                <Text style={styles.toggleIcon}>{icons.contact}</Text>
                <Text style={[styles.toggleText, formData.wearsContacts && styles.toggleTextActive]}>
                  Wears Contacts
                </Text>
                <Text style={styles.toggleCheck}>{formData.wearsContacts ? icons.check : ''}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Screen Time Limit (minutes)</Text>
              <TextInput
                style={styles.formInput}
                value={formData.screenTimeLimit?.toString()}
                onChangeText={(text) => setFormData({ ...formData, screenTimeLimit: parseInt(text) || 60 })}
                placeholder="60"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Reminder Interval (minutes)</Text>
              <TextInput
                style={styles.formInput}
                value={formData.reminderInterval?.toString()}
                onChangeText={(text) => setFormData({ ...formData, reminderInterval: parseInt(text) || 20 })}
                placeholder="20"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Break Duration (seconds)</Text>
              <TextInput
                style={styles.formInput}
                value={formData.breakDuration?.toString()}
                onChangeText={(text) => setFormData({ ...formData, breakDuration: parseInt(text) || 20 })}
                placeholder="20"
                keyboardType="numeric"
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
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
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
  profileCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  profileIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  profileInfo: {
    flex: 1,
  },
  profileLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  profileValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  profileValueActive: {
    color: colors.primary,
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
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: colors.border,
  },
  toggleButtonActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  toggleIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  toggleText: {
    flex: 1,
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  toggleTextActive: {
    color: colors.primary,
  },
  toggleCheck: {
    fontSize: 20,
    color: colors.primary,
  },
});

export default ProfileScreen;
