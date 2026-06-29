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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMedicationStore } from '../store/medicationStore';

const ProfileScreen = ({ navigation }) => {
  const { 
    profile, 
    medications, 
    reminders,
    adherenceHistory,
    updateProfile,
    getAdherenceRate,
    getMedicationsNeedingRefill 
  } = useMedicationStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [editMode, setEditMode] = useState(false);
  const [tempProfile, setTempProfile] = useState({ ...profile });
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  
  useEffect(() => {
    setTempProfile({ ...profile });
  }, [profile]);
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleSaveProfile = () => {
    if (!tempProfile.name || tempProfile.name.trim() === '') {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    
    if (!tempProfile.age || tempProfile.age < 1 || tempProfile.age > 120) {
      Alert.alert('Error', 'Please enter a valid age');
      return;
    }
    
    updateProfile(tempProfile);
    setEditMode(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };
  
  const handleCancelEdit = () => {
    setTempProfile({ ...profile });
    setEditMode(false);
  };
  
  const adherenceRate = getAdherenceRate(30);
  const refillNeeded = getMedicationsNeedingRefill();
  const totalMedications = medications.length;
  const activeReminders = reminders.filter(r => r.enabled).length;
  
  const getAdherenceLevel = (rate) => {
    if (rate >= 90) return { level: 'Excellent', color: colors.success, icon: '🏆' };
    if (rate >= 80) return { level: 'Good', color: colors.primary, icon: '👍' };
    if (rate >= 70) return { level: 'Fair', color: colors.warning, icon: '👌' };
    return { level: 'Needs Improvement', color: colors.error, icon: '📈' };
  };
  
  const adherenceLevel = getAdherenceLevel(adherenceRate);
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subtitle}>Manage your settings and information</Text>
            <TouchableOpacity 
              style={styles.editBtn}
              onPress={() => setEditMode(!editMode)}
            >
              <Text style={styles.editBtnText}>
                {editMode ? 'Cancel' : 'Edit Profile'}
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Profile Overview */}
          <View style={styles.profileSection}>
            <Text style={styles.sectionTitle}>Profile Information</Text>
            <View style={styles.profileCard}>
              {editMode ? (
                <>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Name</Text>
                    <TextInput
                      style={styles.input}
                      value={tempProfile.name}
                      onChangeText={(value) => setTempProfile(prev => ({ ...prev, name: value }))}
                      placeholder="Enter your name"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Age</Text>
                    <TextInput
                      style={styles.input}
                      value={tempProfile.age.toString()}
                      onChangeText={(value) => setTempProfile(prev => ({ 
                        ...prev, 
                        age: parseInt(value) || 0 
                      }))}
                      keyboardType="numeric"
                      placeholder="Enter your age"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Emergency Contact</Text>
                    <TextInput
                      style={styles.input}
                      value={tempProfile.emergencyContact}
                      onChangeText={(value) => setTempProfile(prev => ({ ...prev, emergencyContact: value }))}
                      placeholder="Emergency contact number"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Primary Doctor</Text>
                    <TextInput
                      style={styles.input}
                      value={tempProfile.doctor}
                      onChangeText={(value) => setTempProfile(prev => ({ ...prev, doctor: value }))}
                      placeholder="Doctor's name"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Pharmacy</Text>
                    <TextInput
                      style={styles.input}
                      value={tempProfile.pharmacy}
                      onChangeText={(value) => setTempProfile(prev => ({ ...prev, pharmacy: value }))}
                      placeholder="Pharmacy name"
                    />
                  </View>
                  
                  <View style={styles.formActions}>
                    <TouchableOpacity 
                      style={[styles.formBtn, styles.cancelBtn]}
                      onPress={handleCancelEdit}
                    >
                      <Text style={styles.cancelBtnText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.formBtn, styles.saveBtn]}
                      onPress={handleSaveProfile}
                    >
                      <Text style={styles.saveBtnText}>Save Profile</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <View style={styles.profileDisplay}>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Name</Text>
                    <Text style={styles.profileValue}>{profile.name || 'Not set'}</Text>
                  </View>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Age</Text>
                    <Text style={styles.profileValue}>{profile.age} years</Text>
                  </View>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Emergency Contact</Text>
                    <Text style={styles.profileValue}>{profile.emergencyContact || 'Not set'}</Text>
                  </View>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Primary Doctor</Text>
                    <Text style={styles.profileValue}>{profile.doctor || 'Not set'}</Text>
                  </View>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Pharmacy</Text>
                    <Text style={styles.profileValue}>{profile.pharmacy || 'Not set'}</Text>
                  </View>
                </View>
              )}
            </View>
          </View>
          
          {/* Statistics */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Your Statistics</Text>
            <View style={styles.statsCard}>
              <View style={styles.adherenceOverview}>
                <View style={styles.adherenceHeader}>
                  <Text style={styles.adherenceTitle}>30-Day Adherence</Text>
                  <Text style={styles.adherenceIcon}>{adherenceLevel.icon}</Text>
                </View>
                <Text style={[
                  styles.adherenceRate,
                  { color: adherenceLevel.color }
                ]}>
                  {adherenceRate.toFixed(1)}%
                </Text>
                <Text style={[
                  styles.adherenceLevel,
                  { color: adherenceLevel.color }
                ]}>
                  {adherenceLevel.level}
                </Text>
              </View>
              
              <View style={styles.statsGrid}>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>{icons.medications}</Text>
                  <Text style={styles.statValue}>{totalMedications}</Text>
                  <Text style={styles.statLabel}>Medications</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>{icons.reminders}</Text>
                  <Text style={styles.statValue}>{activeReminders}</Text>
                  <Text style={styles.statLabel}>Active Reminders</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>{icons.pharmacy}</Text>
                  <Text style={styles.statValue}>{refillNeeded.length}</Text>
                  <Text style={styles.statLabel}>Need Refill</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>{icons.calendar}</Text>
                  <Text style={styles.statValue}>{adherenceHistory.length}</Text>
                  <Text style={styles.statLabel}>Total Records</Text>
                </View>
              </View>
            </View>
          </View>
          
          {/* Notification Settings */}
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>Notification Settings</Text>
            <View style={styles.settingsCard}>
              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Push Notifications</Text>
                  <Text style={styles.settingDescription}>Receive medication reminders</Text>
                </View>
                <Switch
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  trackColor={{ false: colors.borderLight, true: colors.primary + '40' }}
                  thumbColor={notificationsEnabled ? colors.primary : colors.textMuted}
                />
              </View>
              
              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Sound</Text>
                  <Text style={styles.settingDescription}>Play sound with reminders</Text>
                </View>
                <Switch
                  value={soundEnabled}
                  onValueChange={setSoundEnabled}
                  trackColor={{ false: colors.borderLight, true: colors.primary + '40' }}
                  thumbColor={soundEnabled ? colors.primary : colors.textMuted}
                />
              </View>
              
              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>Vibration</Text>
                  <Text style={styles.settingDescription}>Vibrate for reminders</Text>
                </View>
                <Switch
                  value={vibrationEnabled}
                  onValueChange={setVibrationEnabled}
                  trackColor={{ false: colors.borderLight, true: colors.primary + '40' }}
                  thumbColor={vibrationEnabled ? colors.primary : colors.textMuted}
                />
              </View>
            </View>
          </View>
          
          {/* Quick Actions */}
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Medications')}
              >
                <Text style={styles.actionIcon}>{icons.medications}</Text>
                <Text style={styles.actionTitle}>Medications</Text>
                <Text style={styles.actionSubtitle}>Manage meds</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Reminders')}
              >
                <Text style={styles.actionIcon}>{icons.reminders}</Text>
                <Text style={styles.actionTitle}>Reminders</Text>
                <Text style={styles.actionSubtitle}>Set alerts</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Calendar')}
              >
                <Text style={styles.actionIcon}>{icons.calendar}</Text>
                <Text style={styles.actionTitle}>Calendar</Text>
                <Text style={styles.actionSubtitle}>View schedule</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => Alert.alert('Export Data', 'Data export feature coming soon!')}
              >
                <Text style={styles.actionIcon}>{icons.sync}</Text>
                <Text style={styles.actionTitle}>Export Data</Text>
                <Text style={styles.actionSubtitle}>Download records</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* App Info */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>About</Text>
            <View style={styles.infoCard}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>App Version</Text>
                <Text style={styles.infoValue}>1.0.0</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Developer</Text>
                <Text style={styles.infoValue}>Health & Wellness Suite</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Last Backup</Text>
                <Text style={styles.infoValue}>Never</Text>
              </View>
            </View>
          </View>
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
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContent: {
    padding: spacing.lg,
  },
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  editBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  editBtnText: {
    color: colors.textLight,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  profileSection: {
    marginBottom: spacing.xl,
  },
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    backgroundColor: colors.background,
  },
  formActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  formBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: colors.borderLight,
  },
  cancelBtnText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  saveBtn: {
    backgroundColor: colors.primary,
  },
  saveBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  profileDisplay: {
    gap: spacing.md,
  },
  profileItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  profileLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  profileValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  statsSection: {
    marginBottom: spacing.xl,
  },
  statsCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  adherenceOverview: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  adherenceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  adherenceTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },
  adherenceIcon: {
    fontSize: 24,
  },
  adherenceRate: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  adherenceLevel: {
    fontSize: fontSize.base,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statItem: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  settingsSection: {
    marginBottom: spacing.xl,
  },
  settingsCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  settingDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  actionsSection: {
    marginBottom: spacing.xl,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  actionTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  actionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  infoSection: {
    marginBottom: spacing.xl,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  infoLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default ProfileScreen;
