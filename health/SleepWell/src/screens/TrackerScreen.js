import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useSleepStore } from '../store/sleepStore';
import TextIcon from '../components/TextIcon';

const TrackerScreen = () => {
  const {
    isTracking,
    currentSession,
    sleepGoal,
    bedtimeGoal,
    wakeTimeGoal,
    alarmEnabled,
    alarmTime,
    smartAlarmWindow,
    factors,
    startSleepTracking,
    stopSleepTracking,
    setSleepGoal,
    setBedtimeGoal,
    setWakeTimeGoal,
    toggleAlarm,
    setAlarmTime,
    setSmartAlarmWindow,
    updateSleepFactors,
  } = useSleepStore();

  const [showAdvanced, setShowAdvanced] = useState(false);

  // Animation values
  const trackingAnim = useRef(new Animated.Value(0)).current;
  const goalsAnim = useRef(new Animated.Value(0)).current;
  const factorsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Tracking animation
    Animated.timing(trackingAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Goals animation with delay
    Animated.timing(goalsAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    // Factors animation with delay
    Animated.timing(factorsAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const formatTime = (time) => {
    return time;
  };

  const getTrackingDuration = () => {
    if (!currentSession) return '00:00';
    const start = new Date(currentSession.startTime);
    const now = new Date();
    const diff = Math.floor((now - start) / 1000 / 60); // minutes
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Sleep Tracking */}
        <Animated.View style={[
          styles.section,
          {
            opacity: trackingAnim,
            transform: [{ translateY: trackingAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Sleep Tracking</Text>
          
          <TouchableOpacity
            style={[
              styles.trackingCard,
              isTracking && styles.trackingCardActive
            ]}
            onPress={isTracking ? stopSleepTracking : startSleepTracking}
          >
            <View style={styles.trackingHeader}>
              <TextIcon 
                name={isTracking ? icons.stop : icons.moon} 
                size={48} 
                color={isTracking ? colors.error : colors.primary} 
              />
              <View style={styles.trackingInfo}>
                <Text style={[
                  styles.trackingTitle,
                  isTracking && styles.trackingTitleActive
                ]}>
                  {isTracking ? 'Tracking Sleep' : 'Start Sleep Tracking'}
                </Text>
                <Text style={styles.trackingSubtitle}>
                  {isTracking ? getTrackingDuration() : 'Tap to begin tracking'}
                </Text>
              </View>
            </View>
            
            {isTracking && (
              <Animated.View style={[
                styles.trackingStatus,
                {
                  opacity: trackingAnim,
                  transform: [{ scale: trackingAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.9, 1]
                  }) }]
                }
              ]}>
                <TextIcon name={icons.clock} size={20} color={colors.primary} />
                <Text style={styles.trackingTime}>Active since {formatTime(bedtimeGoal)}</Text>
              </Animated.View>
            )}
          </TouchableOpacity>
        </Animated.View>

        {/* Sleep Goals */}
        <Animated.View style={[
          styles.section,
          {
            opacity: goalsAnim,
            transform: [{ translateY: goalsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Sleep Goals</Text>
          
          <View style={styles.goalsCard}>
            <View style={styles.goalItem}>
              <View style={styles.goalHeader}>
                <TextIcon name={icons.target} size={24} color={colors.primary} />
                <Text style={styles.goalTitle}>Sleep Duration</Text>
              </View>
              <View style={styles.goalControl}>
                <TouchableOpacity 
                  style={styles.goalButton}
                  onPress={() => setSleepGoal(Math.max(4, sleepGoal - 1))}
                >
                  <Text style={styles.goalButtonText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.goalValue}>{sleepGoal}h</Text>
                <TouchableOpacity 
                  style={styles.goalButton}
                  onPress={() => setSleepGoal(Math.min(12, sleepGoal + 1))}
                >
                  <Text style={styles.goalButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.goalItem}>
              <View style={styles.goalHeader}>
                <TextIcon name={icons.moon} size={24} color={colors.primary} />
                <Text style={styles.goalTitle}>Bedtime Goal</Text>
              </View>
              <TouchableOpacity style={styles.timeSelector}>
                <Text style={styles.timeValue}>{bedtimeGoal}</Text>
                <TextIcon name={icons.clock} size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.goalItem}>
              <View style={styles.goalHeader}>
                <TextIcon name={icons.sun} size={24} color={colors.primary} />
                <Text style={styles.goalTitle}>Wake Time Goal</Text>
              </View>
              <TouchableOpacity style={styles.timeSelector}>
                <Text style={styles.timeValue}>{wakeTimeGoal}</Text>
                <TextIcon name={icons.clock} size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>

        {/* Smart Alarm */}
        <Animated.View style={[
          styles.section,
          {
            opacity: goalsAnim,
            transform: [{ translateY: goalsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Smart Alarm</Text>
          
          <View style={styles.alarmCard}>
            <View style={styles.alarmHeader}>
              <View style={styles.alarmInfo}>
                <Text style={styles.alarmTitle}>Wake Up Alarm</Text>
                <Text style={styles.alarmSubtitle}>Smart wake during light sleep</Text>
              </View>
              <Switch
                value={alarmEnabled}
                onValueChange={toggleAlarm}
                trackColor={{ false: colors.border, true: colors.primary + '40' }}
                thumbColor={alarmEnabled ? colors.primary : colors.textMuted}
              />
            </View>
            
            {alarmEnabled && (
              <View style={styles.alarmSettings}>
                <TouchableOpacity style={styles.timeSelector}>
                  <Text style={styles.timeValue}>{alarmTime}</Text>
                  <TextIcon name={icons.alarm} size={16} color={colors.primary} />
                </TouchableOpacity>
                
                <View style={styles.windowControl}>
                  <Text style={styles.windowLabel}>Window: {smartAlarmWindow} min</Text>
                  <View style={styles.windowButtons}>
                    <TouchableOpacity 
                      style={styles.windowButton}
                      onPress={() => setSmartAlarmWindow(Math.max(10, smartAlarmWindow - 10))}
                    >
                      <Text style={styles.windowButtonText}>-10</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.windowButton}
                      onPress={() => setSmartAlarmWindow(Math.min(60, smartAlarmWindow + 10))}
                    >
                      <Text style={styles.windowButtonText}>+10</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          </View>
        </Animated.View>

        {/* Sleep Factors */}
        <Animated.View style={[
          styles.section,
          {
            opacity: factorsAnim,
            transform: [{ translateY: factorsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Sleep Factors</Text>
            <TouchableOpacity onPress={() => setShowAdvanced(!showAdvanced)}>
              <Text style={styles.advancedButton}>
                {showAdvanced ? 'Hide' : 'Show'} Advanced
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.factorsCard}>
            {Object.entries(factors).map(([key, value]) => (
              <View key={key} style={styles.factorItem}>
                <View style={styles.factorHeader}>
                  <TextIcon name={icons[key]} size={24} color={colors.primary} />
                  <Text style={styles.factorTitle}>
                    {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                  </Text>
                </View>
                <Switch
                  value={value}
                  onValueChange={(val) => updateSleepFactors(key, val)}
                  trackColor={{ false: colors.border, true: colors.primary + '40' }}
                  thumbColor={value ? colors.primary : colors.textMuted}
                />
              </View>
            ))}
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
  section: {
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
  advancedButton: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
  },
  trackingCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadowLarge,
  },
  trackingCardActive: {
    backgroundColor: colors.error + '10',
    borderColor: colors.error,
    borderWidth: 2,
  },
  trackingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackingInfo: {
    marginLeft: spacing.lg,
    flex: 1,
  },
  trackingTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  trackingTitleActive: {
    color: colors.error,
  },
  trackingSubtitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  trackingStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  trackingTime: {
    marginLeft: spacing.sm,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  goalsCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  goalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalTitle: {
    marginLeft: spacing.md,
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  goalControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  goalButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  goalButtonText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  goalValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    minWidth: 40,
    textAlign: 'center',
  },
  timeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  timeValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },
  alarmCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  alarmHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alarmInfo: {
    flex: 1,
  },
  alarmTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  alarmSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  alarmSettings: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  windowControl: {
    alignItems: 'center',
  },
  windowLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  windowButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  windowButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius / 2,
  },
  windowButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textLight,
  },
  factorsCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  factorItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  factorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  factorTitle: {
    marginLeft: spacing.md,
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default TrackerScreen;
