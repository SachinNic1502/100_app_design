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

const HomeScreen = ({ navigation }: any) => {
  const {
    courses,
    userProgress,
    getTotalProgress,
    getCompletedCourses,
    updateLearningStreak,
  } = useInvestStore();

  const [isMounted, setIsMounted] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    setIsMounted(true);
    updateLearningStreak();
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
    return () => setIsMounted(false);
  }, []);

  const totalProgress = isMounted ? getTotalProgress() : 0;
  const completedCourses = isMounted ? getCompletedCourses() : [];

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
              <Text style={styles.greeting}>Welcome back! 👋</Text>
              <Text style={styles.name}>InvestIQ</Text>
            </View>
            <Text style={styles.subtitle}>Continue your investment journey</Text>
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
          {/* Progress Overview */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.cardTitle}>Your Progress</Text>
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

          {/* Quick Actions */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Quick Actions</Text>
              <Text style={styles.sectionSubtitle}>Get started quickly</Text>
            </View>
            <View style={styles.actionsGrid}>
              {/* Row 1 */}
              <View style={styles.actionsRow}>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('Courses')}
                >
                  <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.courses}</Text>
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Courses</Text>
                  <Text style={styles.actionSubtitle}>{courses.length} available</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('Lessons')}
                >
                  <LinearGradient colors={[colors.learning, colors.primary]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.lessons}</Text>
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Lessons</Text>
                  <Text style={styles.actionSubtitle}>{userProgress.totalLessonsCompleted} completed</Text>
                </TouchableOpacity>
              </View>
              {/* Row 2 */}
              <View style={styles.actionsRow}>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('Quiz')}
                >
                  <LinearGradient colors={[colors.wisdom, colors.primary]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.quiz}</Text>
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Quiz</Text>
                  <Text style={styles.actionSubtitle}>Test knowledge</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('Progress')}
                >
                  <LinearGradient colors={[colors.knowledge, colors.primary]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.progress}</Text>
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Progress</Text>
                  <Text style={styles.actionSubtitle}>{totalProgress}% complete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Featured Courses */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Featured Courses</Text>
                <Text style={styles.sectionSubtitle}>Top picks for you</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('Courses')}>
                <View style={styles.seeAllButton}>
                  <Text style={styles.seeAll}>View All</Text>
                  <Text style={styles.seeAllArrow}>{icons.forward}</Text>
                </View>
              </TouchableOpacity>
            </View>
            {courses.slice(0, 3).map((course, index) => (
              <TouchableOpacity 
                key={course.id} 
                style={[styles.courseCard, index === 0 && styles.courseCardFirst]}
                onPress={() => navigation.navigate('Lessons', { courseId: course.id })}
              >
                <View style={styles.courseHeader}>
                  <View style={[styles.courseIcon, { backgroundColor: course.color + '20' }]}>
                    <Text style={styles.courseIconText}>{course.icon}</Text>
                  </View>
                  <View style={styles.courseRating}>
                    <Text style={styles.starIcon}>{icons.star}</Text>
                    <Text style={styles.ratingValue}>{course.rating}</Text>
                  </View>
                </View>
                <Text style={styles.courseName}>{course.title}</Text>
                <Text style={styles.courseDescription}>{course.description}</Text>
                <View style={styles.courseMeta}>
                  <View style={styles.courseMetaItem}>
                    <Text style={styles.courseMetaIcon}>{icons.book}</Text>
                    <Text style={styles.courseMetaText}>{course.lessonsCount} lessons</Text>
                  </View>
                  <View style={styles.courseMetaItem}>
                    <Text style={styles.courseMetaIcon}>{icons.clock}</Text>
                    <Text style={styles.courseMetaText}>{course.duration} min</Text>
                  </View>
                  <View style={[styles.levelBadge, { backgroundColor: course.color + '20' }]}>
                    <Text style={[styles.levelText, { color: course.color }]}>{course.level}</Text>
                  </View>
                </View>
                <View style={styles.courseProgress}>
                  <View style={styles.courseProgressBar}>
                    <View style={[styles.courseProgressFill, { width: `${course.progress}%`, backgroundColor: course.color }]} />
                  </View>
                  <Text style={styles.courseProgressValue}>{course.progress}%</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Achievements */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Achievements</Text>
                <Text style={styles.sectionSubtitle}>{userProgress.achievements.filter(a => a.unlockedAt).length} unlocked</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('Progress')}>
                <View style={styles.seeAllButton}>
                  <Text style={styles.seeAll}>View All</Text>
                  <Text style={styles.seeAllArrow}>{icons.forward}</Text>
                </View>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.achievementsScroll}>
              {userProgress.achievements.slice(0, 6).map((achievement) => (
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
  section: {
    marginBottom: spacing.xl,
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
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '10',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
  },
  seeAll: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
    marginRight: spacing.xs,
  },
  seeAllArrow: {
    fontSize: 14,
    color: colors.primary,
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
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  actionGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionIcon: {
    fontSize: 32,
  },
  actionTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  actionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  courseCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  courseCardFirst: {
    marginTop: 0,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  courseRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  ratingValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  courseName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  courseDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  courseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  courseMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  courseMetaIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  courseMetaText: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  levelBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  levelText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  courseProgress: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseProgressBar: {
    flex: 1,
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    marginRight: spacing.sm,
    overflow: 'hidden',
  },
  courseProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
  courseProgressValue: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  achievementsScroll: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  achievementCard: {
    width: 150,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginRight: spacing.sm,
    alignItems: 'center',
    ...layout.shadow,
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
});

export default HomeScreen;
