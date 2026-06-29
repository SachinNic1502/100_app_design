import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useStepStore } from '../store/stepStore';
import TextIcon from '../components/TextIcon';

const HomeScreen = () => {
  const { 
    todaySteps, 
    todayDistance, 
    todayCalories,
    isTracking,
    dailyGoal,
    level,
    xp,
    coins,
    currentStreak,
    startTracking, 
    stopTracking,
    simulateSteps,
    isGoalReached,
    getWeekStats,
  } = useStepStore();
  
  const [pulseAnim] = useState(new Animated.Value(1));
  const weekStats = getWeekStats();
  const goalReached = isGoalReached();
  
  // Pulse animation when tracking
  useEffect(() => {
    if (isTracking) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    }
  }, [isTracking]);
  
  // Auto-update steps when tracking
  useEffect(() => {
    let interval;
    if (isTracking) {
      interval = setInterval(() => {
        simulateSteps();
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isTracking]);
  
  const toggleTracking = () => {
    if (isTracking) {
      stopTracking();
    } else {
      startTracking();
    }
  };
  
  const progress = Math.min((todaySteps / dailyGoal) * 100, 100);
  const xpToNextLevel = (level * 500) - xp;
  const xpProgress = ((xp % 500) / 500) * 100;
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>StepCounter</Text>
            <Text style={styles.subtitle}>Your daily walking companion</Text>
          </View>
        </LinearGradient>
        
        {/* Level & Stats */}
        <View style={styles.levelSection}>
          <View style={styles.levelCard}>
            <View style={styles.levelInfo}>
              <TextIcon name={icons.star} size={32} color={colors.secondary} />
              <View>
                <Text style={styles.levelText}>Level {level}</Text>
                <Text style={styles.xpText}>{xp} XP</Text>
              </View>
            </View>
            <View style={styles.levelProgress}>
              <Text style={styles.coinsText}>{icons.coins} {coins}</Text>
              <Text style={styles.streakText}>{icons.fire} {currentStreak} days</Text>
            </View>
          </View>
          <View style={styles.xpBar}>
            <View style={[styles.xpFill, { width: `${xpProgress}%` }]} />
          </View>
          <Text style={styles.xpNextText}>{xpToNextLevel} XP to next level</Text>
        </View>
        
        {/* Main Step Counter */}
        <View style={styles.stepSection}>
          <Animated.View style={[styles.stepCard, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.stepCircle}>
              <Text style={styles.stepEmoji}>{icons.steps}</Text>
              <Text style={styles.stepCount}>{todaySteps.toLocaleString()}</Text>
              <Text style={styles.stepLabel}>Steps</Text>
            </View>
            
            {goalReached && (
              <View style={styles.achievementBadge}>
                <Text style={styles.achievementText}>{icons.trophy} Goal Reached!</Text>
              </View>
            )}
          </Animated.View>
          
          {/* Progress Bar */}
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>Daily Goal</Text>
              <Text style={styles.progressValue}>{todaySteps.toLocaleString()} / {dailyGoal.toLocaleString()}</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressPercent}>{Math.round(progress)}% Complete</Text>
          </View>
        </View>
        
        {/* Tracking Button */}
        <TouchableOpacity 
          style={[styles.trackBtn, isTracking && styles.trackBtnActive]}
          onPress={toggleTracking}
        >
          <TextIcon 
            name={isTracking ? icons.pause : icons.start} 
            size={24} 
            color={isTracking ? colors.error : colors.primary} 
          />
          <Text style={[styles.trackBtnText, isTracking && styles.trackBtnTextActive]}>
            {isTracking ? 'Stop Tracking' : 'Start Tracking'}
          </Text>
        </TouchableOpacity>
        
        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Today's Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <TextIcon name={icons.distance} size={24} color={colors.distance} />
              <Text style={styles.statValue}>{(todayDistance / 1000).toFixed(1)}km</Text>
              <Text style={styles.statLabel}>Distance</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.calories} size={24} color={colors.calories} />
              <Text style={styles.statValue}>{todayCalories}</Text>
              <Text style={styles.statLabel}>Calories</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.fitness} size={24} color={colors.secondary} />
              <Text style={styles.statValue}>{weekStats.days}</Text>
              <Text style={styles.statLabel}>Active Days</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.chart} size={24} color={colors.primary} />
              <Text style={styles.statValue}>{Math.round(weekStats.steps / 7).toLocaleString()}</Text>
              <Text style={styles.statLabel}>Daily Avg</Text>
            </View>
          </View>
        </View>
        
        {/* Motivational Quote */}
        <View style={styles.quoteSection}>
          <View style={styles.quoteCard}>
            <TextIcon name={icons.sparkles} size={24} color={colors.secondary} />
            <Text style={styles.quoteText}>
              {goalReached 
                ? "Amazing job! You've crushed your goal today! 🎉"
                : "Every step counts. Keep moving forward! 💪"}
            </Text>
          </View>
        </View>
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
  levelSection: {
    padding: spacing.lg,
    marginTop: -20,
  },
  levelCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  levelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  levelText: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  xpText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  levelProgress: {
    alignItems: 'flex-end',
  },
  coinsText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.secondary,
  },
  streakText: {
    fontSize: fontSize.sm,
    color: colors.warning,
    marginTop: spacing.xs,
  },
  xpBar: {
    height: 6,
    backgroundColor: colors.borderLight,
    borderRadius: 3,
    marginTop: spacing.md,
  },
  xpFill: {
    height: 6,
    backgroundColor: colors.secondary,
    borderRadius: 3,
  },
  xpNextText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  stepSection: {
    padding: spacing.lg,
  },
  stepCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadowLarge,
  },
  stepCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: colors.primary,
  },
  stepEmoji: {
    fontSize: 40,
    marginBottom: spacing.sm,
  },
  stepCount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.primary,
  },
  stepLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  achievementBadge: {
    backgroundColor: colors.secondaryLight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginTop: spacing.md,
  },
  achievementText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.secondaryDark,
  },
  progressCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginTop: spacing.lg,
    ...layout.shadow,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  progressText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  progressValue: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
  },
  progressFill: {
    height: 8,
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressPercent: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  trackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    gap: spacing.sm,
    ...layout.shadow,
  },
  trackBtnActive: {
    backgroundColor: colors.error + '15',
  },
  trackBtnText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.primary,
  },
  trackBtnTextActive: {
    color: colors.error,
  },
  statsSection: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  quoteSection: {
    padding: spacing.lg,
  },
  quoteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondaryLight,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    gap: spacing.sm,
  },
  quoteText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.secondaryDark,
    fontWeight: '500',
  },
});

export default HomeScreen;
