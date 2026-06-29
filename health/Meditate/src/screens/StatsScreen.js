import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMeditationStore } from '../store/meditationStore';
import TextIcon from '../components/TextIcon';

const StatsScreen = ({ navigation }) => {
  const { 
    totalSessions, 
    totalMinutes, 
    currentStreak, 
    longestStreak,
    getWeeklyStats,
    getMonthlyStats 
  } = useMeditationStore();

  const weeklyStats = getWeeklyStats();
  const monthlyStats = getMonthlyStats();

  const StatCard = ({ title, value, subtitle, icon, color = colors.primary }) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: `${color}20` }]}>
        <TextIcon name={icon} size={24} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statSubtitle}>{subtitle}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Progress</Text>
          <TouchableOpacity 
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <TextIcon name={icons.settings} size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Main Stats */}
        <View style={styles.mainStatsContainer}>
          <StatCard
            title="Total Sessions"
            value={totalSessions}
            subtitle="All time"
            icon={icons.selfImprovement}
            color={colors.primary}
          />
          <StatCard
            title="Total Minutes"
            value={totalMinutes}
            subtitle="All time"
            icon={icons.timer}
            color={colors.calories}
          />
        </View>

        {/* Streak Stats */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Your Streaks</Text>
          <View style={styles.streakContainer}>
            <View style={styles.streakCard}>
              <TextIcon name={icons.localFireDepartment} size={20} color={colors.warning} />
              <Text style={styles.streakValue}>{currentStreak}</Text>
              <Text style={styles.streakLabel}>Current Streak</Text>
            </View>
            <View style={styles.streakCard}>
              <TextIcon name={icons.award} size={20} color={colors.warning} />
              <Text style={styles.streakValue}>{longestStreak}</Text>
              <Text style={styles.streakLabel}>Longest Streak</Text>
            </View>
          </View>
        </View>

        {/* Weekly Stats */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.weeklyContainer}>
            <StatCard
              title="Sessions"
              value={weeklyStats.sessions}
              subtitle="This week"
              icon={icons.calendar}
              color={colors.info}
            />
            <StatCard
              title="Minutes"
              value={weeklyStats.minutes}
              subtitle="This week"
              icon={icons.timer}
              color={colors.info}
            />
          </View>
          {weeklyStats.averageDuration > 0 && (
            <View style={styles.averageCard}>
              <Text style={styles.averageLabel}>Average Session</Text>
              <Text style={styles.averageValue}>{weeklyStats.averageDuration} min</Text>
            </View>
          )}
        </View>

        {/* Monthly Stats */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>This Month</Text>
          <View style={styles.monthlyContainer}>
            <StatCard
              title="Sessions"
              value={monthlyStats.sessions}
              subtitle="This month"
              icon={icons.calendar}
              color={colors.success}
            />
            <StatCard
              title="Minutes"
              value={monthlyStats.minutes}
              subtitle="This month"
              icon={icons.timer}
              color={colors.success}
            />
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsContainer}>
            <View style={styles.achievementCard}>
              <TextIcon name={icons.emojiEvents} size={32} color={colors.warning} />
              <Text style={styles.achievementTitle}>First Step</Text>
              <Text style={styles.achievementDesc}>Complete your first session</Text>
            </View>
            {totalSessions >= 7 && (
              <View style={styles.achievementCard}>
                <TextIcon name={icons.emojiEvents} size={32} color={colors.warning} />
                <Text style={styles.achievementTitle}>Week Warrior</Text>
                <Text style={styles.achievementDesc}>7 sessions completed</Text>
              </View>
            )}
            {currentStreak >= 3 && (
              <View style={styles.achievementCard}>
                <TextIcon name={icons.emojiEvents} size={32} color={colors.warning} />
                <Text style={styles.achievementTitle}>On Fire</Text>
                <Text style={styles.achievementDesc}>3 day streak</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    fontFamily: typography.headerFont,
  },
  settingsButton: {
    padding: spacing.sm,
    borderRadius: dimensions.borderRadius,
    backgroundColor: `${colors.primary}20`,
  },
  mainStatsContainer: {
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
    ...layout.shadow,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  statValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    fontFamily: typography.monoFont,
  },
  statTitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontFamily: typography.subHeaderFont,
  },
  statSubtitle: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    fontFamily: typography.bodyFont,
  },
  sectionContainer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
    fontFamily: typography.subHeaderFont,
  },
  streakContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  streakCard: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
    ...layout.shadow,
  },
  streakValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
    fontFamily: typography.monoFont,
  },
  streakLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontFamily: typography.subHeaderFont,
  },
  weeklyContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  averageCard: {
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...layout.shadow,
  },
  averageLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontFamily: typography.subHeaderFont,
  },
  averageValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.primary,
    fontFamily: typography.monoFont,
  },
  monthlyContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  achievementsContainer: {
    gap: spacing.md,
  },
  achievementCard: {
    backgroundColor: colors.background,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    flexDirection: 'row',
    alignItems: 'center',
    ...layout.shadow,
  },
  achievementTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginLeft: spacing.md,
    fontFamily: typography.subHeaderFont,
  },
  achievementDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginLeft: spacing.md,
    fontFamily: typography.bodyFont,
  },
});

export default StatsScreen;
