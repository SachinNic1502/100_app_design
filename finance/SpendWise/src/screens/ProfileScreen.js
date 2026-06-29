import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Modal,
  Alert,
  Animated,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useFinanceStore from '../store/financeStore';

const ProfileScreen = ({ navigation }) => {
  const { profile, settings, savingsGoals, updateProfile, updateSettings, updateSavingsGoal, deleteSavingsGoal, resetData } = useFinanceStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    currency: '',
    monthlyBudget: '',
    savingsGoal: '',
  });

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

  const openEditProfile = () => {
    setFormData(profile);
    setModalVisible(true);
  };

  const saveProfile = () => {
    // Validation
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    if (formData.name.trim().length < 2) {
      Alert.alert('Error', 'Name must be at least 2 characters long');
      return;
    }

    if (!formData.monthlyBudget || parseFloat(formData.monthlyBudget) <= 0) {
      Alert.alert('Error', 'Please enter a valid monthly budget');
      return;
    }

    if (!formData.savingsGoal || parseFloat(formData.savingsGoal) <= 0) {
      Alert.alert('Error', 'Please enter a valid savings goal');
      return;
    }

    const updatedProfile = {
      name: formData.name.trim(),
      currency: formData.currency,
      monthlyBudget: parseFloat(formData.monthlyBudget),
      savingsGoal: parseFloat(formData.savingsGoal),
    };

    updateProfile(updatedProfile);
    setModalVisible(false);
    
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const toggleSetting = (key) => {
    updateSettings({ [key]: !settings[key] });
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'This will permanently delete all your financial data. Are you sure?',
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

  const deleteGoal = (goalId) => {
    Alert.alert(
      'Delete Savings Goal',
      'Are you sure you want to delete this savings goal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteSavingsGoal(goalId);
            Alert.alert('Success', 'Savings goal deleted successfully!');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatar}>{icons.profile}</Text>
            </View>
            <Text style={styles.userName}>{profile.name}</Text>
            <Text style={styles.userInfo}>Smart Spender</Text>
            <TouchableOpacity style={styles.editButton} onPress={openEditProfile}>
              <Text style={styles.editIcon}>{icons.pen}</Text>
              <Text style={styles.editText}>Edit Profile</Text>
            </TouchableOpacity>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Financial Summary */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>{icons.wallet} Your Profile</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Monthly Budget</Text>
              <Text style={styles.summaryValue}>{profile.currency}{profile.monthlyBudget}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Savings Goal</Text>
              <Text style={styles.summaryValue}>{profile.currency}{profile.savingsGoal}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Currency</Text>
              <Text style={styles.summaryValue}>{profile.currency}</Text>
            </View>
          </View>

          {/* Savings Goals */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Savings Goals</Text>
            {savingsGoals.map((goal) => {
              const progress = (goal.current / goal.target) * 100;
              return (
                <View key={goal.id} style={styles.goalCard}>
                  <View style={styles.goalHeader}>
                    <Text style={styles.goalIcon}>{goal.icon}</Text>
                    <View style={styles.goalInfo}>
                      <Text style={styles.goalName}>{goal.name}</Text>
                      <Text style={styles.goalAmount}>
                        {profile.currency}{goal.current.toFixed(2)} / {profile.currency}{goal.target.toFixed(2)}
                      </Text>
                    </View>
                    <TouchableOpacity onPress={() => deleteGoal(goal.id)}>
                      <Text style={styles.deleteIcon}>{icons.delete}</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.goalBar}>
                    <View style={[styles.goalBarFill, { width: `${Math.min(progress, 100)}%` }]} />
                  </View>
                  <Text style={styles.goalProgress}>{progress.toFixed(0)}% complete</Text>
                </View>
              );
            })}
          </View>

          {/* Settings */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Settings</Text>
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
                  <Text style={styles.settingIcon}>{icons.fingerprint}</Text>
                  <Text style={styles.settingLabel}>Biometric Auth</Text>
                </View>
                <Switch
                  value={settings.biometricAuth}
                  onValueChange={() => toggleSetting('biometricAuth')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.biometricAuth ? colors.surface : colors.textMuted}
                />
              </View>
              <View style={[styles.settingRow, styles.settingRowLast]}>
                <View style={styles.settingLeft}>
                  <Text style={styles.settingIcon}>{icons.settings}</Text>
                  <Text style={styles.settingLabel}>Dark Mode</Text>
                </View>
                <Switch
                  value={settings.darkMode}
                  onValueChange={() => toggleSetting('darkMode')}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={settings.darkMode ? colors.surface : colors.textMuted}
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
              <TouchableOpacity style={styles.linkRow}>
                <View style={styles.linkLeft}>
                  <Text style={styles.linkIcon}>{icons.info}</Text>
                  <Text style={styles.linkText}>About SpendWise</Text>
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
            <Text style={styles.appName}>SpendWise</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
            <Text style={styles.appCopyright}> 2026 Finance Suite</Text>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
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
              <Text style={styles.formLabel}>Monthly Budget</Text>
              <TextInput
                style={styles.formInput}
                value={formData.monthlyBudget?.toString()}
                onChangeText={(text) => setFormData({ ...formData, monthlyBudget: parseInt(text) || 2000 })}
                placeholder="2000"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Savings Goal</Text>
              <TextInput
                style={styles.formInput}
                value={formData.savingsGoal?.toString()}
                onChangeText={(text) => setFormData({ ...formData, savingsGoal: parseInt(text) || 10000 })}
                placeholder="10000"
                keyboardType="numeric"
              />
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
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
  },
  summaryCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  summaryTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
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
  goalCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  goalIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  goalInfo: {
    flex: 1,
  },
  goalName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  goalAmount: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  deleteIcon: {
    fontSize: 20,
    color: colors.expense,
  },
  goalBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  goalBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  goalProgress: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'right',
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
