import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMedicationStore, TIME_OF_DAY } from '../store/medicationStore';

const RemindersScreen = ({ navigation }) => {
  const { 
    medications, 
    reminders, 
    updateReminder,
    deleteReminder,
    addReminder 
  } = useMedicationStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleToggleReminder = (reminderId) => {
    const reminder = reminders.find(r => r.id === reminderId);
    if (reminder) {
      updateReminder(reminderId, { enabled: !reminder.enabled });
    }
  };
  
  const handleDeleteReminder = (reminderId) => {
    Alert.alert(
      'Delete Reminder',
      'Are you sure you want to delete this reminder?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            deleteReminder(reminderId);
            Alert.alert('Success', 'Reminder deleted successfully!');
          }
        },
      ]
    );
  };
  
  const getMedicationName = (medicationId) => {
    const medication = medications.find(m => m.id === medicationId);
    return medication ? medication.name : 'Unknown Medication';
  };
  
  const getMedicationColor = (medicationId) => {
    const medication = medications.find(m => m.id === medicationId);
    return medication ? medication.color : colors.textSecondary;
  };
  
  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };
  
  const getDaysText = (days) => {
    if (days.length === 7) return 'Daily';
    if (days.length === 5 && !days.includes('saturday') && !days.includes('sunday')) return 'Weekdays';
    if (days.length === 2 && days.includes('saturday') && days.includes('sunday')) return 'Weekends';
    
    const dayNames = {
      monday: 'Mon',
      tuesday: 'Tue',
      wednesday: 'Wed',
      thursday: 'Thu',
      friday: 'Fri',
      saturday: 'Sat',
      sunday: 'Sun',
    };
    
    return days.map(day => dayNames[day]).join(', ');
  };
  
  const sortRemindersByTime = (reminderList) => {
    return reminderList.sort((a, b) => a.time.localeCompare(b.time));
  };
  
  const groupedReminders = reminders.reduce((groups, reminder) => {
    const medication = medications.find(m => m.id === reminder.medicationId);
    if (medication) {
      if (!groups[reminder.medicationId]) {
        groups[reminder.medicationId] = {
          medication,
          reminders: [],
        };
      }
      groups[reminder.medicationId].reminders.push(reminder);
    }
    return groups;
  }, {});
  
  const addQuickReminder = (medicationId) => {
    addReminder({
      medicationId,
      time: '09:00',
      days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
      enabled: true,
    });
    Alert.alert('Success', 'Reminder added successfully!');
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Reminders</Text>
            <Text style={styles.subtitle}>Manage your medication reminders</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Quick Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Reminder Overview</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>{icons.reminders}</Text>
                <Text style={styles.statValue}>{reminders.length}</Text>
                <Text style={styles.statLabel}>Total</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>{icons.check}</Text>
                <Text style={styles.statValue}>{reminders.filter(r => r.enabled).length}</Text>
                <Text style={styles.statLabel}>Active</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>{icons.missed}</Text>
                <Text style={styles.statValue}>{reminders.filter(r => !r.enabled).length}</Text>
                <Text style={styles.statLabel}>Paused</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>{icons.medications}</Text>
                <Text style={styles.statValue}>{Object.keys(groupedReminders).length}</Text>
                <Text style={styles.statLabel}>Medications</Text>
              </View>
            </View>
          </View>
          
          {/* Reminders by Medication */}
          <View style={styles.remindersSection}>
            <Text style={styles.sectionTitle}>Medication Reminders</Text>
            
            {Object.keys(groupedReminders).length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.reminders}</Text>
                <Text style={styles.emptyText}>No reminders set</Text>
                <Text style={styles.emptySubtext}>Add reminders to stay on track</Text>
              </View>
            ) : (
              Object.values(groupedReminders).map(({ medication, reminders: medReminders }) => (
                <View key={medication.id} style={styles.medicationCard}>
                  <View style={styles.medicationHeader}>
                    <View style={styles.medicationInfo}>
                      <View style={[styles.colorDot, { backgroundColor: medication.color }]} />
                      <Text style={styles.medicationName}>{medication.name}</Text>
                      <Text style={styles.medicationDosage}>{medication.dosage}</Text>
                    </View>
                    <TouchableOpacity 
                      style={styles.addReminderBtn}
                      onPress={() => addQuickReminder(medication.id)}
                    >
                      <Text style={styles.addReminderBtnText}>+ Add</Text>
                    </TouchableOpacity>
                  </View>
                  
                  <View style={styles.remindersList}>
                    {sortRemindersByTime(medReminders).map((reminder) => (
                      <View key={reminder.id} style={styles.reminderItem}>
                        <View style={styles.reminderMain}>
                          <View style={styles.reminderTime}>
                            <Text style={styles.timeText}>{formatTime(reminder.time)}</Text>
                            <Text style={styles.daysText}>{getDaysText(reminder.days)}</Text>
                          </View>
                          <View style={styles.reminderControls}>
                            <Switch
                              value={reminder.enabled}
                              onValueChange={() => handleToggleReminder(reminder.id)}
                              trackColor={{ false: colors.borderLight, true: colors.primary + '40' }}
                              thumbColor={reminder.enabled ? colors.primary : colors.textMuted}
                            />
                            <TouchableOpacity 
                              style={styles.deleteBtn}
                              onPress={() => handleDeleteReminder(reminder.id)}
                            >
                              <Text style={styles.deleteBtnText}>🗑️</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              ))
            )}
          </View>
          
          {/* Time-based Schedule */}
          <View style={styles.scheduleSection}>
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
            <View style={styles.scheduleCard}>
              {[
                { time: 'morning', label: 'Morning', icon: icons.morning },
                { time: 'afternoon', label: 'Afternoon', icon: icons.afternoon },
                { time: 'evening', label: 'Evening', icon: icons.evening },
                { time: 'night', label: 'Night', icon: icons.night },
              ].map((period) => {
                const periodReminders = reminders.filter(reminder => {
                  const hour = parseInt(reminder.time.split(':')[0]);
                  const medication = medications.find(m => m.id === reminder.medicationId);
                  if (!medication || !reminder.enabled) return false;
                  
                  const isInPeriod = (
                    (period.time === 'morning' && hour >= 6 && hour < 12) ||
                    (period.time === 'afternoon' && hour >= 12 && hour < 17) ||
                    (period.time === 'evening' && hour >= 17 && hour < 21) ||
                    (period.time === 'night' && (hour >= 21 || hour < 6))
                  );
                  
                  const isToday = reminder.days.includes(new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase());
                  
                  return isInPeriod && isToday;
                });
                
                return (
                  <View key={period.time} style={styles.scheduleItem}>
                    <View style={styles.schedulePeriod}>
                      <Text style={styles.periodIcon}>{period.icon}</Text>
                      <Text style={styles.periodLabel}>{period.label}</Text>
                    </View>
                    <View style={styles.scheduleReminders}>
                      {periodReminders.length === 0 ? (
                        <Text style={styles.noRemindersText}>No reminders</Text>
                      ) : (
                        periodReminders.map((reminder) => {
                          const medication = medications.find(m => m.id === reminder.medicationId);
                          return (
                            <View key={reminder.id} style={styles.scheduleReminder}>
                              <View style={[styles.scheduleColorDot, { backgroundColor: medication.color }]} />
                              <Text style={styles.scheduleMedication}>{medication.name}</Text>
                              <Text style={styles.scheduleTime}>{formatTime(reminder.time)}</Text>
                            </View>
                          );
                        })
                      )}
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
          
          {/* Tips */}
          <View style={styles.tipsSection}>
            <Text style={styles.sectionTitle}>Reminder Tips</Text>
            <View style={styles.tipsCard}>
              <View style={styles.tip}>
                <Text style={styles.tipIcon}>💡</Text>
                <Text style={styles.tipText}>
                  Set multiple reminders for medications taken at different times of the day
                </Text>
              </View>
              <View style={styles.tip}>
                <Text style={styles.tipIcon}>⏰</Text>
                <Text style={styles.tipText}>
                  Enable notifications in your device settings to receive reminder alerts
                </Text>
              </View>
              <View style={styles.tip}>
                <Text style={styles.tipIcon}>📱</Text>
                <Text style={styles.tipText}>
                  Keep your phone nearby and volume up to ensure you hear reminders
                </Text>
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
  statsSection: {
    marginBottom: spacing.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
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
  },
  remindersSection: {
    marginBottom: spacing.xl,
  },
  emptyState: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  medicationCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  medicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  medicationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  medicationName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },
  medicationDosage: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  addReminderBtn: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 16,
  },
  addReminderBtnText: {
    color: colors.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  remindersList: {
    gap: spacing.sm,
  },
  reminderItem: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
  },
  reminderMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reminderTime: {
    flex: 1,
  },
  timeText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  daysText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  reminderControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  deleteBtn: {
    padding: spacing.sm,
  },
  deleteBtnText: {
    fontSize: 16,
  },
  scheduleSection: {
    marginBottom: spacing.xl,
  },
  scheduleCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  scheduleItem: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  schedulePeriod: {
    width: 80,
    alignItems: 'center',
  },
  periodIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  periodLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  scheduleReminders: {
    flex: 1,
    paddingLeft: spacing.md,
  },
  noRemindersText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  scheduleReminder: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  scheduleColorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  scheduleMedication: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textPrimary,
  },
  scheduleTime: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  tipsSection: {
    marginBottom: spacing.xl,
  },
  tipsCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  tipIcon: {
    fontSize: 20,
    marginRight: spacing.md,
    marginTop: spacing.xs,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

export default RemindersScreen;
