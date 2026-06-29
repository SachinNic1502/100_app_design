import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  TextInput,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWaterStore } from '../store/waterStore';
import TextIcon from '../components/TextIcon';

const RemindersScreen = () => {
  const { 
    reminders, 
    reminderEnabled, 
    toggleReminder, 
    updateReminderTime,
    addReminder,
    removeReminder,
  } = useWaterStore();
  
  const [editingId, setEditingId] = useState(null);
  const [newTime, setNewTime] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    Animated.timing(contentAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleTimeChange = (id, time) => {
    // Simple time validation (HH:MM format)
    const timeRegex = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
    if (timeRegex.test(time)) {
      updateReminderTime(id, time);
      setEditingId(null);
    }
  };

  const handleAddReminder = () => {
    const timeRegex = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
    if (!timeRegex.test(newTime)) {
      Alert.alert('Invalid Time', 'Please enter time in HH:MM format (e.g., 14:30)');
      return;
    }
    if (newLabel.trim().length === 0) {
      Alert.alert('Missing Label', 'Please enter a label for this reminder');
      return;
    }
    
    addReminder(newTime, newLabel.trim());
    setNewTime('');
    setNewLabel('');
    setShowAddForm(false);
  };

  const handleDeleteReminder = (id) => {
    Alert.alert(
      'Delete Reminder',
      'Are you sure you want to delete this reminder?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => removeReminder(id) }
      ]
    );
  };

  const enabledCount = reminders.filter(r => r.enabled).length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[
            styles.headerContent,
            {
              opacity: headerAnim,
              transform: [{ translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-30, 0]
              }) }]
            }
          ]}>
            <Text style={styles.title}>Reminders</Text>
            <Text style={styles.subtitle}>Stay on track with hydration alerts</Text>
          </Animated.View>
        </LinearGradient>

        {/* Master Toggle */}
        <Animated.View style={[
          styles.toggleSection,
          {
            opacity: contentAnim,
            transform: [{ scale: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.9, 1]
            }) }]
          }
        ]}>
          <View style={styles.masterToggleCard}>
            <View style={styles.masterToggleInfo}>
              <TextIcon name={reminderEnabled ? icons.bell : icons.mute} size={28} color={reminderEnabled ? colors.primary : colors.textSecondary} />
              <View style={styles.masterToggleText}>
                <Text style={styles.masterToggleTitle}>Hydration Reminders</Text>
                <Text style={styles.masterToggleSubtext}>
                  {reminderEnabled ? `${enabledCount} reminders active` : 'Reminders are disabled'}
                </Text>
              </View>
            </View>
            <Switch
              value={reminderEnabled}
              onValueChange={() => {}}
              trackColor={{ false: colors.border, true: colors.primaryLight }}
              thumbColor={reminderEnabled ? colors.primary : colors.textMuted}
            />
          </View>
        </Animated.View>

        {/* Reminders List */}
        <Animated.View style={[
          styles.remindersSection,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Reminders</Text>
            <TouchableOpacity onPress={() => setShowAddForm(!showAddForm)}>
              <TextIcon name={showAddForm ? icons.close : icons.add} size={24} color={colors.primary} />
            </TouchableOpacity>
          </View>

          {showAddForm && (
            <View style={styles.addForm}>
              <Text style={styles.addFormTitle}>Add New Reminder</Text>
              <TextInput
                style={styles.addFormInput}
                value={newTime}
                onChangeText={setNewTime}
                placeholder="Time (e.g., 14:30)"
                keyboardType="numbers-and-punctuation"
                maxLength={5}
              />
              <TextInput
                style={styles.addFormInput}
                value={newLabel}
                onChangeText={setNewLabel}
                placeholder="Label (e.g., Afternoon Drink)"
                maxLength={30}
              />
              <View style={styles.addFormButtons}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAddForm(false)}>
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.addBtn} onPress={handleAddReminder}>
                  <Text style={styles.addBtnText}>Add Reminder</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {reminders.map((reminder) => (
            <View key={reminder.id} style={[
              styles.reminderCard,
              !reminderEnabled && styles.reminderCardDisabled
            ]}>
              <View style={styles.reminderInfo}>
                <View style={styles.reminderIcon}>
                  <TextIcon 
                    name={reminder.enabled ? icons.time : icons.mute} 
                    size={20} 
                    color={reminder.enabled ? colors.primary : colors.textMuted} 
                  />
                </View>
                <View style={styles.reminderDetails}>
                  {editingId === reminder.id ? (
                    <TextInput
                      style={styles.timeInput}
                      value={newTime || reminder.time}
                      onChangeText={setNewTime}
                      onBlur={() => handleTimeChange(reminder.id, newTime || reminder.time)}
                      autoFocus
                      keyboardType="numbers-and-punctuation"
                      maxLength={5}
                    />
                  ) : (
                    <TouchableOpacity onPress={() => {
                      setEditingId(reminder.id);
                      setNewTime(reminder.time);
                    }}>
                      <Text style={[
                        styles.reminderTime,
                        !reminder.enabled && styles.reminderTextDisabled
                      ]}>
                        {reminder.time}
                      </Text>
                    </TouchableOpacity>
                  )}
                  <Text style={[
                    styles.reminderLabel,
                    !reminder.enabled && styles.reminderTextDisabled
                  ]}>
                    {reminder.label}
                  </Text>
                </View>
              </View>
              <View style={styles.reminderActions}>
                <Switch
                  value={reminder.enabled}
                  onValueChange={() => toggleReminder(reminder.id)}
                  trackColor={{ false: colors.border, true: colors.primaryLight }}
                  thumbColor={reminder.enabled ? colors.primary : colors.textMuted}
                  disabled={!reminderEnabled}
                />
                <TouchableOpacity 
                  style={styles.deleteBtn}
                  onPress={() => handleDeleteReminder(reminder.id)}
                >
                  <TextIcon name={icons.delete} size={18} color={colors.error} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </Animated.View>

        {/* Tips Section */}
        <Animated.View style={[
          styles.tipsSection,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Smart Tips</Text>
          <View style={styles.tipCard}>
            <TextIcon name={icons.lightbulb} size={20} color={colors.warning} />
            <Text style={styles.tipText}>
              Enable reminders to build consistent hydration habits. Start with 3-4 reminders per day.
            </Text>
          </View>
          <View style={styles.tipCard}>
            <TextIcon name={icons.clock} size={20} color={colors.info} />
            <Text style={styles.tipText}>
              Space reminders 2-3 hours apart for optimal hydration without overdrinking.
            </Text>
          </View>
          <View style={styles.tipCard}>
            <TextIcon name={icons.morning} size={20} color={colors.success} />
            <Text style={styles.tipText}>
              Start your day with a glass of water to kickstart your metabolism.
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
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
  toggleSection: {
    padding: spacing.lg,
    marginTop: -20,
  },
  masterToggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...layout.shadow,
  },
  masterToggleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  masterToggleText: {
    flex: 1,
  },
  masterToggleTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  masterToggleSubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  remindersSection: {
    padding: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  addForm: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  addFormTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  addFormInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadiusSmall,
    padding: spacing.md,
    marginBottom: spacing.sm,
    fontSize: fontSize.base,
  },
  addFormButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  cancelBtn: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cancelBtnText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  addBtn: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
    borderRadius: dimensions.borderRadius,
    backgroundColor: colors.primary,
  },
  addBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  reminderCardDisabled: {
    opacity: 0.6,
  },
  reminderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  reminderIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.waterSurface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reminderDetails: {
    flex: 1,
  },
  reminderTime: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  reminderTextDisabled: {
    color: colors.textMuted,
  },
  timeInput: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
    paddingVertical: 0,
  },
  reminderLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  reminderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  deleteBtn: {
    padding: spacing.xs,
  },
  tipsSection: {
    padding: spacing.lg,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

export default RemindersScreen;
