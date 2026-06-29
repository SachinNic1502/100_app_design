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
import { useStepStore, ACHIEVEMENTS } from '../store/stepStore';
import TextIcon from '../components/TextIcon';

const GOALS = [
  { id: '5k', name: '5K Steps Daily', target: 5000, icon: '🚶', difficulty: 'easy' },
  { id: '10k', name: '10K Steps Daily', target: 10000, icon: '🏃', difficulty: 'medium' },
  { id: '15k', name: '15K Steps Daily', target: 15000, icon: '🏃‍♂️', difficulty: 'hard' },
  { id: '20k', name: '20K Steps Daily', target: 20000, icon: '🏃‍♀️', difficulty: 'epic' },
];

const REWARDS = [
  { id: 'bronze', name: 'Bronze Walker', requirement: 7, icon: '🥉', color: colors.bronze },
  { id: 'silver', name: 'Silver Walker', requirement: 30, icon: '🥈', color: colors.silver },
  { id: 'gold', name: 'Gold Walker', requirement: 100, icon: '🥇', color: colors.gold },
  { id: 'platinum', name: 'Platinum Walker', requirement: 365, icon: '💎', color: colors.platinum },
];

const GoalsScreen = () => {
  const { 
    todaySteps, 
    dailyGoal, 
    level, 
    xp, 
    coins, 
    achievements, 
    totalSteps,
    setDailyGoal,
    unlockAchievement,
    getWeekStats,
  } = useStepStore();
  
  const [selectedGoal, setSelectedGoal] = useState(dailyGoal);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const weekStats = getWeekStats();
  const progress = Math.min((todaySteps / dailyGoal) * 100, 100);
  
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return colors.easy;
      case 'medium': return colors.medium;
      case 'hard': return colors.hard;
      case 'epic': return colors.epic;
      default: return colors.primary;
    }
  };
  
  const handleGoalChange = (goal) => {
    setDailyGoal(goal);
    setSelectedGoal(goal);
  };
  
  const isGoalCompleted = (goal) => {
    return todaySteps >= goal;
  };
  
  const getUnlockedRewards = () => {
    const activeDays = weekStats.days;
    return REWARDS.filter(reward => activeDays >= reward.requirement);
  };
  
  const getProgressToNextReward = () => {
    const activeDays = weekStats.days;
    const nextReward = REWARDS.find(r => activeDays < r.requirement);
    if (!nextReward) return { progress: 100, next: null };
    const previousRequirement = REWARDS.find(r => r.requirement < nextReward.requirement)?.requirement || 0;
    const progress = ((activeDays - previousRequirement) / (nextReward.requirement - previousRequirement)) * 100;
    return { progress, next: nextReward };
  };
  
  const { progress: rewardProgress, next: nextReward } = getProgressToNextReward();
  const unlockedRewards = getUnlockedRewards();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Goals</Text>
            <Text style={styles.subtitle}>Set targets and earn rewards</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Current Goal Progress */}
          <View style={styles.currentGoalSection}>
            <Text style={styles.sectionTitle}>Today's Progress</Text>
            <View style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <View>
                  <Text style={styles.progressTitle}>Daily Goal</Text>
                  <Text style={styles.progressValue}>
                    {todaySteps.toLocaleString()} / {dailyGoal.toLocaleString()} steps
                  </Text>
                </View>
                <View style={styles.progressPercent}>
                  <Text style={styles.progressPercentText}>{Math.round(progress)}%</Text>
                </View>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              {progress >= 100 && (
                <View style={styles.achievementBadge}>
                  <Text style={styles.achievementText}>{icons.trophy} Goal Achieved!</Text>
                </View>
              )}
            </View>
          </View>
          
          {/* Goal Selection */}
          <View style={styles.goalsSection}>
            <Text style={styles.sectionTitle}>Choose Daily Goal</Text>
            <View style={styles.goalsGrid}>
              {GOALS.map((goal) => {
                const isCompleted = isGoalCompleted(goal.target);
                const isSelected = selectedGoal === goal.target;
                const color = getDifficultyColor(goal.difficulty);
                
                return (
                  <TouchableOpacity
                    key={goal.id}
                    style={[
                      styles.goalCard,
                      isSelected && { backgroundColor: color + '20', borderColor: color },
                      isCompleted && { backgroundColor: colors.success + '20', borderColor: colors.success },
                    ]}
                    onPress={() => handleGoalChange(goal.target)}
                  >
                    <Text style={styles.goalIcon}>{goal.icon}</Text>
                    <Text style={styles.goalName}>{goal.name}</Text>
                    <Text style={styles.goalTarget}>{goal.target.toLocaleString()} steps</Text>
                    <View style={[styles.difficultyBadge, { backgroundColor: color + '20' }]}>
                      <Text style={[styles.difficultyText, { color: color }]}>
                        {goal.difficulty}
                      </Text>
                    </View>
                    {isCompleted && (
                      <View style={styles.completedBadge}>
                        <Text style={styles.completedText}>{icons.check} Done</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
          
          {/* User Level & XP */}
          <View style={styles.levelSection}>
            <Text style={styles.sectionTitle}>Your Progress</Text>
            <View style={styles.levelCard}>
              <View style={styles.levelHeader}>
                <View style={styles.levelInfo}>
                  <TextIcon name={icons.star} size={32} color={colors.secondary} />
                  <View>
                    <Text style={styles.levelText}>Level {level}</Text>
                    <Text style={styles.xpText}>{xp} XP</Text>
                  </View>
                </View>
                <View style={styles.levelStats}>
                  <Text style={styles.coinsText}>{icons.coins} {coins}</Text>
                  <Text style={styles.stepsText}>{icons.steps} {totalSteps.toLocaleString()}</Text>
                </View>
              </View>
              <View style={styles.xpBar}>
                <View style={[styles.xpFill, { width: `${((xp % 500) / 500) * 100}%` }]} />
              </View>
              <Text style={styles.xpNextText}>{500 - (xp % 500)} XP to next level</Text>
            </View>
          </View>
          
          {/* Rewards Progress */}
          <View style={styles.rewardsSection}>
            <Text style={styles.sectionTitle}>Walking Rewards</Text>
            <View style={styles.rewardsCard}>
              <View style={styles.rewardsHeader}>
                <Text style={styles.rewardsTitle}>Consistency Rewards</Text>
                <Text style={styles.rewardsSubtitle}>Walk daily to unlock</Text>
              </View>
              <View style={styles.rewardsProgress}>
                <View style={styles.rewardsBar}>
                  <View style={[styles.rewardsFill, { width: `${rewardProgress}%` }]} />
                </View>
                {nextReward && (
                  <Text style={styles.nextRewardText}>
                    Next: {nextReward.icon} {nextReward.name} ({nextReward.requirement} days)
                  </Text>
                )}
              </View>
              <View style={styles.rewardsGrid}>
                {REWARDS.map((reward) => {
                  const isUnlocked = unlockedRewards.some(r => r.id === reward.id);
                  return (
                    <View 
                      key={reward.id} 
                      style={[
                        styles.rewardItem,
                        isUnlocked && styles.rewardItemUnlocked,
                      ]}
                    >
                      <Text style={[
                        styles.rewardIcon,
                        !isUnlocked && styles.rewardIconLocked,
                      ]}>
                        {isUnlocked ? reward.icon : '🔒'}
                      </Text>
                      <Text style={[
                        styles.rewardName,
                        !isUnlocked && styles.rewardNameLocked,
                      ]}>
                        {reward.name}
                      </Text>
                      <Text style={styles.rewardRequirement}>{reward.requirement} days</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>
          
          {/* Achievements */}
          <View style={styles.achievementsSection}>
            <Text style={styles.sectionTitle}>Achievements</Text>
            {achievements.length === 0 ? (
              <View style={styles.emptyCard}>
                <TextIcon name={icons.medal} size={32} color={colors.textMuted} />
                <Text style={styles.emptyText}>No achievements yet</Text>
                <Text style={styles.emptySubtext}>Complete goals and challenges to earn achievements!</Text>
              </View>
            ) : (
              <View style={styles.achievementsGrid}>
                {achievements.map((achievement) => (
                  <View key={achievement.id} style={styles.achievementItem}>
                    <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                    <Text style={styles.achievementName}>{achievement.name}</Text>
                  </View>
                ))}
              </View>
            )}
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
  currentGoalSection: {
    marginBottom: spacing.xl,
  },
  progressCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadowLarge,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  progressTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  progressValue: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  progressPercent: {
    alignItems: 'center',
  },
  progressPercentText: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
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
  achievementBadge: {
    backgroundColor: colors.successLight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  achievementText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.success,
  },
  goalsSection: {
    marginBottom: spacing.xl,
  },
  goalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  goalCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    ...layout.shadow,
  },
  goalIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  goalName: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  goalTarget: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.xs,
  },
  difficultyBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    marginTop: spacing.sm,
  },
  difficultyText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  completedBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    marginTop: spacing.sm,
  },
  completedText: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    fontWeight: '600',
  },
  levelSection: {
    marginBottom: spacing.xl,
  },
  levelCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadowLarge,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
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
    marginTop: spacing.xs,
  },
  levelStats: {
    alignItems: 'flex-end',
  },
  coinsText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.warning,
  },
  stepsText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  xpBar: {
    height: 6,
    backgroundColor: colors.borderLight,
    borderRadius: 3,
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
  rewardsSection: {
    marginBottom: spacing.xl,
  },
  rewardsCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadowLarge,
  },
  rewardsHeader: {
    marginBottom: spacing.md,
  },
  rewardsTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  rewardsSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  rewardsProgress: {
    marginBottom: spacing.lg,
  },
  rewardsBar: {
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
  },
  rewardsFill: {
    height: 8,
    backgroundColor: colors.gold,
    borderRadius: 4,
  },
  nextRewardText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  rewardsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rewardItem: {
    flex: 1,
    backgroundColor: colors.borderLight,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    opacity: 0.6,
  },
  rewardItemUnlocked: {
    backgroundColor: colors.gold + '20',
    opacity: 1,
  },
  rewardIcon: {
    fontSize: 24,
    marginBottom: spacing.sm,
  },
  rewardIconLocked: {
    opacity: 0.5,
  },
  rewardName: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  rewardNameLocked: {
    color: colors.textMuted,
  },
  rewardRequirement: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  achievementsSection: {
    marginBottom: spacing.xl,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    ...layout.shadow,
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  achievementName: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default GoalsScreen;
