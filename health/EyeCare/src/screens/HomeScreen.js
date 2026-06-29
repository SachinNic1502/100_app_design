import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useEyeStore } from '../store/eyeStore';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const {
    profile,
    eyeHealth,
    getTodayBreaks,
    getTodayScreenTime,
    settings,
    startBreak,
  } = useEyeStore();

  const [selectedTime, setSelectedTime] = useState(20);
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

  const todayBreaks = getTodayBreaks();
  const screenTime = getTodayScreenTime();

  const handleQuickBreak = (duration) => {
    startBreak({ type: 'quick', duration });
    navigation.navigate('Timer', { duration, type: 'quick' });
  };

  return (
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.header}
        >
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.greeting}>Hello, {profile.name || 'there'}! 👁️</Text>
            <Text style={styles.subtitle}>Take care of your eyes today</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Eye Health Status */}
          <View style={styles.healthCard}>
            <View style={styles.healthHeader}>
              <Text style={styles.healthIcon}>{icons.eye}</Text>
              <View style={styles.healthInfo}>
                <Text style={styles.healthLabel}>Eye Health Status</Text>
                <Text style={[styles.healthValue, { color: colors.eyeHealthy }]}>
                  {todayBreaks >= 3 ? 'Good' : 'Needs Attention'}
                </Text>
              </View>
            </View>
            <View style={styles.healthStats}>
              <View style={styles.healthStat}>
                <Text style={styles.healthStatValue}>{todayBreaks}</Text>
                <Text style={styles.healthStatLabel}>Breaks Today</Text>
              </View>
              <View style={styles.healthDivider} />
              <View style={styles.healthStat}>
                <Text style={styles.healthStatValue}>{eyeHealth.streakDays}</Text>
                <Text style={styles.healthStatLabel}>Day Streak</Text>
              </View>
              <View style={styles.healthDivider} />
              <View style={styles.healthStat}>
                <Text style={styles.healthStatValue}>{eyeHealth.exercisesCompleted}</Text>
                <Text style={styles.healthStatLabel}>Exercises</Text>
              </View>
            </View>
          </View>

          {/* 20-20-20 Timer */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Break Timer</Text>
            <View style={styles.timerOptions}>
              {[20, 30, 45, 60].map((time) => (
                <TouchableOpacity
                  key={time}
                  style={[
                    styles.timerOption,
                    selectedTime === time && styles.timerOptionSelected,
                  ]}
                  onPress={() => handleQuickBreak(time)}
                >
                  <Text style={[styles.timerIcon, selectedTime === time && styles.timerIconSelected]}>
                    {icons.clock}
                  </Text>
                  <Text style={[styles.timerText, selectedTime === time && styles.timerTextSelected]}>
                    {time}s
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Timer', { type: '202020' })}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.primary + '20' }]}>
                  <Text style={styles.actionIcon}>{icons.twenty}</Text>
                </View>
                <Text style={styles.actionTitle}>20-20-20 Rule</Text>
                <Text style={styles.actionSubtitle}>Complete eye rest</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Exercises')}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.eyeHealthy + '20' }]}>
                  <Text style={styles.actionIcon}>{icons.exercises}</Text>
                </View>
                <Text style={styles.actionTitle}>Eye Exercises</Text>
                <Text style={styles.actionSubtitle}>5 exercises available</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Stats')}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.info + '20' }]}>
                  <Text style={styles.actionIcon}>{icons.stats}</Text>
                </View>
                <Text style={styles.actionTitle}>View Stats</Text>
                <Text style={styles.actionSubtitle}>Track your progress</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Profile')}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.warning + '20' }]}>
                  <Text style={styles.actionIcon}>{icons.settings}</Text>
                </View>
                <Text style={styles.actionTitle}>Settings</Text>
                <Text style={styles.actionSubtitle}>Customize your plan</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Daily Tip */}
          <View style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <Text style={styles.tipIcon}>{icons.tip}</Text>
              <Text style={styles.tipTitle}>Daily Eye Care Tip</Text>
            </View>
            <Text style={styles.tipText}>
              Follow the 20-20-20 rule: Every 20 minutes, look at something 20 feet away for 20 seconds. This helps reduce digital eye strain and keeps your eyes healthy.
            </Text>
          </View>

          {/* Screen Time Info */}
          <View style={styles.screenTimeCard}>
            <Text style={styles.screenTimeIcon}>{icons.phone}</Text>
            <View style={styles.screenTimeInfo}>
              <Text style={styles.screenTimeLabel}>Today's Screen Time</Text>
              <Text style={styles.screenTimeValue}>{screenTime} min</Text>
              <Text style={styles.screenTimeTarget}>
                Target: {profile.screenTimeLimit} min
              </Text>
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
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  greeting: {
    fontSize: fontSize.lg,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
  },
  healthCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  healthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  healthIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  healthInfo: {
    flex: 1,
  },
  healthLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  healthValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
  },
  healthStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  healthStat: {
    alignItems: 'center',
  },
  healthStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  healthStatLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  healthDivider: {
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
  timerOptions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  timerOption: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
  },
  timerOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  timerIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  timerIconSelected: {
    color: colors.primary,
  },
  timerText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  timerTextSelected: {
    color: colors.primary,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionCard: {
    width: (width - spacing.lg * 3) / 2,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    ...layout.shadow,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionIcon: {
    fontSize: 24,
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
  tipCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  tipIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  tipTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  tipText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  screenTimeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  screenTimeIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  screenTimeInfo: {
    flex: 1,
  },
  screenTimeLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  screenTimeValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  screenTimeTarget: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});

export default HomeScreen;
