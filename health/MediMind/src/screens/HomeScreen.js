import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMedicationStore } from '../store/medicationStore';
import TextIcon from '../components/TextIcon';

const HomeScreen = ({ navigation }) => {
  const { 
    profile, 
    getTodaysMedications,
    getTodaysAdherence,
    getUpcomingReminders,
    getMissedDoses,
    getMedicationsNeedingRefill,
    recordAdherence 
  } = useMedicationStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = useState(false);
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const todaysMedications = getTodaysMedications();
  const todaysAdherence = getTodaysAdherence();
  const upcomingReminders = getUpcomingReminders();
  const missedDoses = getMissedDoses();
  const refillNeeded = getMedicationsNeedingRefill();
  
  const handleMarkAsTaken = (medicationId, reminderId) => {
    recordAdherence(medicationId, 'taken');
    Alert.alert('Success', 'Medication marked as taken!');
  };
  
  const handleMarkAsMissed = (medicationId, reminderId) => {
    recordAdherence(medicationId, 'missed');
    Alert.alert('Missed', 'Medication marked as missed. You can take it later if needed.');
  };
  
  const getAdherenceRate = () => {
    if (todaysMedications.length === 0) return 100;
    const taken = todaysAdherence.filter(a => a.status === 'taken').length;
    return Math.round((taken / todaysMedications.length) * 100);
  };
  
  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };
  
  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.greeting}>{getTimeGreeting()}</Text>
            <Text style={styles.title}>{profile.name || 'Welcome'}</Text>
            <Text style={styles.subtitle}>Your medication companion</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Quick Stats */}
          <View style={styles.statsSection}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Today's Overview</Text>
                <Text style={styles.sectionSubtitle}>Track your medication progress</Text>
              </View>
              <TouchableOpacity style={styles.refreshButton}>
                <TextIcon name={icons.refresh} size={18} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            {/* Main Stat Card */}
            <TouchableOpacity style={styles.mainStatCard}>
              <LinearGradient 
                colors={[colors.primary, colors.primaryDark]} 
                style={styles.mainStatGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.mainStatContent}>
                  <View style={styles.mainStatLeft}>
                    <TextIcon name={icons.medications} size={32} color={colors.surface} />
                    <View style={styles.mainStatText}>
                      <Text style={styles.mainStatValue}>{todaysMedications.length}</Text>
                      <Text style={styles.mainStatLabel}>Active Medications</Text>
                    </View>
                  </View>
                  <View style={styles.mainStatRight}>
                    <Text style={styles.mainStatPercentage}>{getAdherenceRate()}%</Text>
                    <Text style={styles.mainStatSublabel}>Adherence Rate</Text>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
            
            {/* Secondary Stats */}
            <View style={styles.secondaryStatsGrid}>
              <TouchableOpacity style={[styles.secondaryStatCard, { backgroundColor: colors.warning + '15' }]}>
                <View style={styles.secondaryStatContent}>
                  <TextIcon name={icons.upcoming} size={24} color={colors.warning} />
                  <Text style={styles.secondaryStatValue}>{upcomingReminders.length}</Text>
                  <Text style={styles.secondaryStatLabel}>Upcoming</Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity style={[styles.secondaryStatCard, { backgroundColor: colors.error + '15' }]}>
                <View style={styles.secondaryStatContent}>
                  <TextIcon name={icons.missed} size={24} color={colors.error} />
                  <Text style={styles.secondaryStatValue}>{missedDoses.length}</Text>
                  <Text style={styles.secondaryStatLabel}>Missed</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Urgent Alerts */}
          {(missedDoses.length > 0 || refillNeeded.length > 0) && (
            <View style={styles.alertsSection}>
              <Text style={styles.sectionTitle}>Urgent Alerts</Text>
              {missedDoses.length > 0 && (
                <View style={[styles.alertCard, { backgroundColor: colors.error + '20' }]}>
                  <Text style={styles.alertIcon}>{icons.warning}</Text>
                  <View style={styles.alertContent}>
                    <Text style={[styles.alertTitle, { color: colors.error }]}>
                      Missed Doses
                    </Text>
                    <Text style={styles.alertText}>
                      You have {missedDoses.length} missed dose{missedDoses.length > 1 ? 's' : ''}
                    </Text>
                  </View>
                </View>
              )}
              {refillNeeded.length > 0 && (
                <View style={[styles.alertCard, { backgroundColor: colors.warning + '20' }]}>
                  <Text style={styles.alertIcon}>{icons.pharmacy}</Text>
                  <View style={styles.alertContent}>
                    <Text style={[styles.alertTitle, { color: colors.warning }]}>
                      Refill Needed
                    </Text>
                    <Text style={styles.alertText}>
                      {refillNeeded.length} medication{refillNeeded.length > 1 ? 's' : ''} need refill
                    </Text>
                  </View>
                </View>
              )}
            </View>
          )}
          
          {/* Today's Medications */}
          <View style={styles.medicationsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's Medications</Text>
              <TouchableOpacity 
                style={styles.viewAllBtn}
                onPress={() => navigation.navigate('Medications')}
              >
                <Text style={styles.viewAllBtnText}>View All</Text>
              </TouchableOpacity>
            </View>
            
            {todaysMedications.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.medications}</Text>
                <Text style={styles.emptyText}>No medications scheduled</Text>
                <Text style={styles.emptySubtext}>Enjoy your medication-free day!</Text>
              </View>
            ) : (
              todaysMedications.map((item) => (
                <View key={item.id} style={styles.medicationCard}>
                  <View style={styles.medicationHeader}>
                    <View style={styles.medicationInfo}>
                      <View style={[styles.colorDot, { backgroundColor: item.medication.color }]} />
                      <View style={styles.medicationDetails}>
                        <Text style={styles.medicationName}>{item.medication.name}</Text>
                        <Text style={styles.medicationDosage}>{item.medication.dosage}</Text>
                      </View>
                    </View>
                    <View style={styles.medicationTime}>
                      <Text style={styles.timeText}>{formatTime(item.time)}</Text>
                      <Text style={styles.timeLabel}>{item.medication.type}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.medicationActions}>
                    <TouchableOpacity 
                      style={[styles.actionBtn, styles.takenBtn]}
                      onPress={() => handleMarkAsTaken(item.medicationId, item.id)}
                    >
                      <Text style={styles.takenBtnText}>✓ Taken</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.actionBtn, styles.missedBtn]}
                      onPress={() => handleMarkAsMissed(item.medicationId, item.id)}
                    >
                      <Text style={styles.missedBtnText}>✗ Missed</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </View>
          
          {/* Upcoming Reminders */}
          {upcomingReminders.length > 0 && (
            <View style={styles.upcomingSection}>
              <Text style={styles.sectionTitle}>Upcoming Reminders</Text>
              {upcomingReminders.slice(0, 3).map((item) => (
                <View key={item.id} style={styles.upcomingCard}>
                  <Text style={styles.upcomingTime}>{formatTime(item.time)}</Text>
                  <Text style={styles.upcomingMedication}>{item.medication.name}</Text>
                  <Text style={styles.upcomingDosage}>{item.medication.dosage}</Text>
                </View>
              ))}
            </View>
          )}
          
          {/* Quick Actions */}
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionGrid}>
              <TouchableOpacity 
                style={styles.quickActionCard}
                onPress={() => navigation.navigate('Medications')}
              >
                <Text style={styles.actionIcon}>{icons.medications}</Text>
                <Text style={styles.actionTitle}>Medications</Text>
                <Text style={styles.actionSubtitle}>Manage meds</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.quickActionCard}
                onPress={() => navigation.navigate('Reminders')}
              >
                <Text style={styles.actionIcon}>{icons.reminders}</Text>
                <Text style={styles.actionTitle}>Reminders</Text>
                <Text style={styles.actionSubtitle}>Set alerts</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.quickActionCard}
                onPress={() => navigation.navigate('Calendar')}
              >
                <Text style={styles.actionIcon}>{icons.calendar}</Text>
                <Text style={styles.actionTitle}>Calendar</Text>
                <Text style={styles.actionSubtitle}>View schedule</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.quickActionCard}
                onPress={() => navigation.navigate('Profile')}
              >
                <Text style={styles.actionIcon}>{icons.settings}</Text>
                <Text style={styles.actionTitle}>Profile</Text>
                <Text style={styles.actionSubtitle}>Settings</Text>
              </TouchableOpacity>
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
  greeting: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.xs,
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  viewAllBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.primary + '20',
    borderRadius: 16,
  },
  viewAllBtnText: {
    color: colors.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  mainStatCard: {
    borderRadius: dimensions.borderRadiusLarge,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  mainStatGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
  },
  mainStatContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mainStatLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mainStatText: {
    marginLeft: spacing.md,
  },
  mainStatValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
  },
  mainStatLabel: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.9)',
    marginTop: spacing.xs,
  },
  mainStatRight: {
    alignItems: 'flex-end',
  },
  mainStatPercentage: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.surface,
  },
  mainStatSublabel: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.9)',
    marginTop: spacing.xs,
  },
  secondaryStatsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  secondaryStatCard: {
    flex: 1,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'transparent',
    ...layout.shadow,
  },
  secondaryStatContent: {
    alignItems: 'center',
  },
  secondaryStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  secondaryStatLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  refreshButton: {
    padding: spacing.sm,
    backgroundColor: colors.background,
    borderRadius: 20,
  },
  refreshIcon: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  statCardPrimary: {
    overflow: 'hidden',
  },
  statCardSuccess: {
    backgroundColor: colors.success + '10',
    borderWidth: 1,
    borderColor: colors.success + '20',
  },
  statCardWarning: {
    backgroundColor: colors.warning + '10',
    borderWidth: 1,
    borderColor: colors.warning + '20',
  },
  statCardError: {
    backgroundColor: colors.error + '10',
    borderWidth: 1,
    borderColor: colors.error + '20',
  },
  statCardGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  statCardInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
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
    fontSize: 28,
    marginBottom: spacing.sm,
    textAlign: 'center',
    lineHeight: 32,
    includeFontPadding: false,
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
  alertsSection: {
    marginBottom: spacing.xl,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  alertIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  alertText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  medicationsSection: {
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
  medicationDetails: {
    flex: 1,
  },
  medicationName: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  medicationDosage: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  medicationTime: {
    alignItems: 'flex-end',
  },
  timeText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.primary,
  },
  timeLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  medicationActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
  },
  takenBtn: {
    backgroundColor: colors.success,
  },
  takenBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  missedBtn: {
    backgroundColor: colors.error,
  },
  missedBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  upcomingSection: {
    marginBottom: spacing.xl,
  },
  upcomingCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    ...layout.shadow,
  },
  upcomingTime: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.primary,
    marginRight: spacing.md,
    minWidth: 60,
  },
  upcomingMedication: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  upcomingDosage: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  actionsSection: {
    marginBottom: spacing.xl,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  quickActionCard: {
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
  },
});

export default HomeScreen;
