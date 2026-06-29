import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useInvestStore from '../store/investStore';

const ProgressScreen = ({ navigation }: any) => {
  const {
    courses,
    userProgress,
    getTotalProgress,
    getCompletedCourses,
  } = useInvestStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const totalProgress = getTotalProgress();
  const completedCourses = getCompletedCourses();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient 
          colors={[colors.primary, colors.accent, colors.primaryDark]} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.headerTop}>
              <Text style={styles.greeting}>Your Progress</Text>
              <Text style={styles.name}>Stats Overview</Text>
            </View>
            <Text style={styles.subtitle}>Track your learning journey</Text>
          </Animated.View>
          
          {/* Floating Stats */}
          <Animated.View style={[styles.headerStats, { opacity: fadeAnim }]}>
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.fire}</Text>
              </View>
              <Text style={styles.headerStatValue}>{userProgress.learningStreak}</Text>
              <Text style={styles.headerStatLabel}>Day Streak</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.graduation}</Text>
              </View>
              <Text style={styles.headerStatValue}>{completedCourses.length}</Text>
              <Text style={styles.headerStatLabel}>Completed</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.book}</Text>
              </View>
              <Text style={styles.headerStatValue}>{userProgress.totalLessonsCompleted}</Text>
              <Text style={styles.headerStatLabel}>Lessons</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Overall Progress */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.cardTitle}>Overall Progress</Text>
                <Text style={styles.cardSubtitle}>Keep learning!</Text>
              </View>
              <View style={[styles.progressBadge, { backgroundColor: colors.learning + '20' }]}>
                <Text style={[styles.progressBadgeText, { color: colors.learning }]}>
                  {totalProgress}%
                </Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${totalProgress}%`, backgroundColor: colors.learning }]} />
            </View>
            <View style={styles.progressDetails}>
              <Text style={styles.progressDetailText}>{completedCourses.length} of {courses.length} courses completed</Text>
            </View>
          </View>

          {/* Stats Grid */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Statistics</Text>
                <Text style={styles.sectionSubtitle}>Your learning metrics</Text>
              </View>
            </View>
            <View style={styles.actionsGrid}>
              {/* Row 1 */}
              <View style={styles.actionsRow}>
                <View style={styles.actionCard}>
                  <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.graduation}</Text>
                  </LinearGradient>
                  <Text style={styles.actionValue}>{userProgress.totalCoursesEnrolled}</Text>
                  <Text style={styles.actionLabel}>Enrolled</Text>
                </View>
                <View style={styles.actionCard}>
                  <LinearGradient colors={[colors.learning, colors.primary]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.book}</Text>
                  </LinearGradient>
                  <Text style={styles.actionValue}>{userProgress.totalLessonsCompleted}</Text>
                  <Text style={styles.actionLabel}>Lessons</Text>
                </View>
              </View>
              {/* Row 2 */}
              <View style={styles.actionsRow}>
                <View style={styles.actionCard}>
                  <LinearGradient colors={[colors.wisdom, colors.primary]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.fire}</Text>
                  </LinearGradient>
                  <Text style={styles.actionValue}>{userProgress.learningStreak}</Text>
                  <Text style={styles.actionLabel}>Day Streak</Text>
                </View>
                <View style={styles.actionCard}>
                  <LinearGradient colors={[colors.knowledge, colors.primary]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.trophy}</Text>
                  </LinearGradient>
                  <Text style={styles.actionValue}>{userProgress.totalQuizScore}</Text>
                  <Text style={styles.actionLabel}>Quiz Score</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Achievements */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Achievements</Text>
                <Text style={styles.sectionSubtitle}>{userProgress.achievements.filter(a => a.unlockedAt).length} unlocked</Text>
              </View>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.achievementsScroll}>
              {userProgress.achievements.map((achievement) => (
                <View
                  key={achievement.id}
                  style={[
                    styles.achievementCard,
                    !achievement.unlockedAt && styles.achievementLocked
                  ]}
                >
                  <View style={[
                    styles.achievementIconBg,
                    achievement.unlockedAt && { backgroundColor: colors.wisdom + '20' }
                  ]}>
                    <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                  </View>
                  <Text style={styles.achievementTitle}>{achievement.title}</Text>
                  {achievement.unlockedAt && (
                    <Text style={styles.achievementDate}>
                      {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </Text>
                  )}
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Course Progress */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Course Progress</Text>
                <Text style={styles.sectionSubtitle}>{courses.length} courses</Text>
              </View>
            </View>
            {courses.map((course) => (
              <View key={course.id} style={styles.courseProgressCard}>
                <View style={styles.courseProgressHeader}>
                  <View style={[styles.courseIcon, { backgroundColor: course.color + '20' }]}>
                    <Text style={styles.courseIconText}>{course.icon}</Text>
                  </View>
                  <View style={[styles.progressBadge, { backgroundColor: course.color + '20' }]}>
                    <Text style={[styles.progressBadgeText, { color: course.color }]}>
                      {course.progress}%
                    </Text>
                  </View>
                </View>
                <Text style={styles.courseProgressName}>{course.title}</Text>
                <View style={styles.courseProgressBar}>
                  <View style={[styles.courseProgressFill, { width: `${course.progress}%`, backgroundColor: course.color }]} />
                </View>
                <Text style={styles.courseProgressText}>{course.completedLessons}/{course.lessonsCount} lessons completed</Text>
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
  headerTop: {
    marginBottom: spacing.sm,
  },
  greeting: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.xs,
  },
  name: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.7)',
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  headerStat: {
    alignItems: 'center',
  },
  statIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  statIcon: {
    fontSize: 18,
  },
  headerStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  headerStatLabel: {
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.7)',
  },
  headerDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  content: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cardTitleRow: {
    flex: 1,
  },
  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  progressBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
  },
  progressBadgeText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: 5,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  progressDetails: {
    marginTop: spacing.xs,
  },
  progressDetailText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitleRow: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  seeAll: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  actionsGrid: {
    gap: spacing.md,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadowLight,
  },
  actionGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionIcon: {
    fontSize: 28,
  },
  actionValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  actionLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: spacing.lg,
  },
  achievementsScroll: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  achievementCard: {
    width: 140,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginRight: spacing.sm,
    alignItems: 'center',
    ...layout.shadowLight,
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  achievementIcon: {
    fontSize: 28,
  },
  achievementTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  achievementDate: {
    fontSize: fontSize.xs,
    color: colors.learning,
  },
  courseProgressCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  courseProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  courseIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseIconText: {
    fontSize: 28,
  },
  courseProgressName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  courseProgressBar: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    marginBottom: spacing.xs,
    overflow: 'hidden',
  },
  courseProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
  courseProgressText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});

export default ProgressScreen;
