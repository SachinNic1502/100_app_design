import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
  TextInput,
  Switch,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useAllergyStore } from '../store/allergyStore';

const ProfileScreen = ({ navigation }) => {
  const { 
    profile, 
    updateProfile, 
    settings, 
    updateSettings,
    allergies,
    scanHistory,
    emergencyContacts
  } = useAllergyStore();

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

  const getSevereAllergies = () => allergies.filter(a => a.severity === 'severe' || a.severity === 'lifeThreatening');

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
            <Text style={styles.userEmail}>{profile.emergencyContact?.relationship || 'Allergy Alert User'}</Text>
            <TouchableOpacity style={styles.editButton} onPress={openEditProfile}>
              <Text style={styles.editIcon}>{icons.edit}</Text>
              <Text style={styles.editText}>Edit Profile</Text>
            </TouchableOpacity>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}>
          {/* Stats Overview */}
          <View style={styles.statsSection}>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{allergies.length}</Text>
                <Text style={styles.statLabel}>Allergies</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{getSevereAllergies().length}</Text>
                <Text style={styles.statLabel}>Severe</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{scanHistory.length}</Text>
                <Text style={styles.statLabel}>Scans</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{emergencyContacts.length}</Text>
                <Text style={styles.statLabel}>Contacts</Text>
              </View>
            </View>
          </View>

          {/* Emergency Contact Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Emergency Contact</Text>
            {profile.emergencyContact?.name ? (
              <View style={styles.emergencyCard}>
                <View style={styles.contactRow}>
                  <Text style={styles.contactIconLarge}>{icons.phone}</Text>
                  <View style={styles.contactDetails}>
                    <Text style={styles.contactName}>{profile.emergencyContact.name}</Text>
                    <Text style={styles.contactPhone}>{profile.emergencyContact.phone}</Text>
                    <Text style={styles.contactRelationship}>{profile.emergencyContact.relationship}</Text>
                  </View>
                </View>
              </View>
            ) : (
              <TouchableOpacity 
                style={styles.addEmergencyCard}
                onPress={openEditProfile}
              >
                <Text style={styles.addIcon}>{icons.add}</Text>
                <Text style={styles.addText}>Add Emergency Contact</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Medical Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Medical Information</Text>
            <View style={styles.medicalCard}>
              <View style={styles.medicalRow}>
                <Text style={styles.medicalIcon}>{icons.cross}</Text>
                <View style={styles.medicalContent}>
                  <Text style={styles.medicalLabel}>Blood Type</Text>
                  <Text style={styles.medicalValue}>{profile.bloodType || 'Not set'}</Text>
                </View>
              </View>
              {profile.doctor?.name && (
                <View style={styles.medicalRow}>
                  <Text style={styles.medicalIcon}>{icons.doctor}</Text>
                  <View style={styles.medicalContent}>
                    <Text style={styles.medicalLabel}>Primary Doctor</Text>
                    <Text style={styles.medicalValue}>{profile.doctor.name}</Text>
                    <Text style={styles.medicalSubtext}>{profile.doctor.phone}</Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>App Settings</Text>
            <View style={styles.settingsCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.notification}</Text>
                  <Text style={styles.settingLabel}>Notifications</Text>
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
                  <Text style={styles.settingIcon}>{icons.scan}</Text>
                  <Text style={styles.settingLabel}>Auto Scan</Text>
                </View>
                <Switch
                  value={settings.autoScan}
                  onValueChange={() => toggleSetting('autoScan')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.autoScan ? colors.surface : colors.textMuted}
                />
              </View>

              <View style={[styles.settingRow, styles.settingRowLast]}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.warning}</Text>
                  <Text style={styles.settingLabel}>Show Warnings</Text>
                </View>
                <Switch
                  value={settings.showWarnings}
                  onValueChange={() => toggleSetting('showWarnings')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.showWarnings ? colors.surface : colors.textMuted}
                />
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsCard}>
              <TouchableOpacity 
                style={styles.actionRow}
                onPress={() => navigation.navigate('Allergies')}
              >
                <View style={styles.actionLeft}>
                  <Text style={styles.actionIcon}>{icons.peanut}</Text>
                  <Text style={styles.actionLabel}>Manage Allergies</Text>
                </View>
                <Text style={styles.actionArrow}>›</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionRow}
                onPress={() => navigation.navigate('Emergency')}
              >
                <View style={styles.actionLeft}>
                  <Text style={styles.actionIcon}>{icons.emergency}</Text>
                  <Text style={styles.actionLabel}>Emergency Contacts</Text>
                </View>
                <Text style={styles.actionArrow}>›</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionRow}
                onPress={() => Alert.alert('Export Data', 'This feature will export all your data to a file.')}
              >
                <View style={styles.actionLeft}>
                  <Text style={styles.actionIcon}>{icons.share}</Text>
                  <Text style={styles.actionLabel}>Export Data</Text>
                </View>
                <Text style={styles.actionArrow}>›</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionRow, styles.actionRowLast]}
                onPress={() => Alert.alert('Privacy Policy', 'Your data is stored locally on your device and is never shared with third parties.')}
              >
                <View style={styles.actionLeft}>
                  <Text style={styles.actionIcon}>{icons.shield}</Text>
                  <Text style={styles.actionLabel}>Privacy & Security</Text>
                </View>
                <Text style={styles.actionArrow}>›</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* App Info */}
          <View style={styles.appInfoSection}>
            <Text style={styles.appName}>AllergyAlert</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
            <Text style={styles.appCopyright}>© 2026 Health & Wellness Suite</Text>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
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
              <Text style={styles.formLabel}>Full Name</Text>
              <TextInput
                style={styles.formInput}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholder="Enter your name"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Blood Type</Text>
              <TextInput
                style={styles.formInput}
                value={formData.bloodType}
                onChangeText={(text) => setFormData({ ...formData, bloodType: text })}
                placeholder="e.g., A+, O-, B+"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Primary Doctor</Text>
              <TextInput
                style={styles.formInput}
                value={formData.doctor?.name}
                onChangeText={(text) => setFormData({ 
                  ...formData, 
                  doctor: { ...formData.doctor, name: text } 
                })}
                placeholder="Doctor's name"
              />
              <TextInput
                style={[styles.formInput, styles.formInputMargin]}
                value={formData.doctor?.phone}
                onChangeText={(text) => setFormData({ 
                  ...formData, 
                  doctor: { ...formData.doctor, phone: text } 
                })}
                placeholder="Doctor's phone number"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Emergency Contact</Text>
              <TextInput
                style={styles.formInput}
                value={formData.emergencyContact?.name}
                onChangeText={(text) => setFormData({ 
                  ...formData, 
                  emergencyContact: { ...formData.emergencyContact, name: text } 
                })}
                placeholder="Contact name"
              />
              <TextInput
                style={[styles.formInput, styles.formInputMargin]}
                value={formData.emergencyContact?.phone}
                onChangeText={(text) => setFormData({ 
                  ...formData, 
                  emergencyContact: { ...formData.emergencyContact, phone: text } 
                })}
                placeholder="Contact phone number"
                keyboardType="phone-pad"
              />
              <TextInput
                style={[styles.formInput, styles.formInputMargin]}
                value={formData.emergencyContact?.relationship}
                onChangeText={(text) => setFormData({ 
                  ...formData, 
                  emergencyContact: { ...formData.emergencyContact, relationship: text } 
                })}
                placeholder="Relationship (e.g., Spouse, Parent)"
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
  userEmail: {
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
  statsSection: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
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
  emergencyCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactIconLarge: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  contactDetails: {
    flex: 1,
  },
  contactName: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  contactPhone: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  contactRelationship: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  addEmergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.info + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.info,
    borderStyle: 'dashed',
  },
  addIcon: {
    fontSize: 20,
    color: colors.info,
    marginRight: spacing.sm,
  },
  addText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.info,
  },
  medicalCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  medicalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  medicalIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  medicalContent: {
    flex: 1,
  },
  medicalLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  medicalValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  medicalSubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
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
  actionsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  actionRowLast: {
    borderBottomWidth: 0,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  actionLabel: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  actionArrow: {
    fontSize: fontSize.xl,
    color: colors.textSecondary,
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
  formInputMargin: {
    marginTop: spacing.sm,
  },
});

export default ProfileScreen;
