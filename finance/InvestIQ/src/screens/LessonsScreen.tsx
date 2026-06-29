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

const LessonsScreen = ({ navigation, route }: any) => {
  const { courses, lessons, getCourseById, getLessonsByCourseId, setCurrentCourse, completeLesson } = useInvestStore();
  const [selectedCourseId, setSelectedCourseId] = useState(route.params?.courseId || courses[0]?.id);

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

  const currentCourse = getCourseById(selectedCourseId);
  const courseLessons = getLessonsByCourseId(selectedCourseId);

  const handleLessonClick = (lesson: any) => {
    setCurrentCourse(currentCourse || null);
    navigation.navigate('LessonDetail', { lessonId: lesson.id });
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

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
            <Text style={styles.headerTitle}>Lessons</Text>
            <Text style={styles.headerSubtitle}>{currentCourse?.title || 'Select a course'}</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Course Selector */}
          <ScrollView style={styles.courseScroll} horizontal showsHorizontalScrollIndicator={false}>
            {courses.map((course) => (
              <TouchableOpacity
                key={course.id}
                style={[
                  styles.courseChip,
                  selectedCourseId === course.id && styles.courseChipActive
                ]}
                onPress={() => setSelectedCourseId(course.id)}
              >
                <View style={[styles.courseChipIcon, { backgroundColor: course.color + '20' }]}>
                  <Text style={styles.courseChipIconText}>{course.icon}</Text>
                </View>
                <Text style={[
                  styles.courseChipText,
                  selectedCourseId === course.id && styles.courseChipTextActive
                ]}>
                  {course.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Lessons List */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Course Content</Text>
              <Text style={styles.sectionSubtitle}>
                {courseLessons.length} lessons • {currentCourse?.duration || 0} min
              </Text>
            </View>

            {courseLessons.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.lessons}</Text>
                <Text style={styles.emptyText}>No lessons available</Text>
                <Text style={styles.emptySubtext}>Check back soon for new content</Text>
              </View>
            ) : (
              courseLessons.map((lesson, index) => (
                <TouchableOpacity
                  key={lesson.id}
                  style={styles.lessonCard}
                  onPress={() => handleLessonClick(lesson)}
                >
                  <View style={[
                    styles.lessonNumber,
                    lesson.isCompleted && styles.lessonNumberCompleted
                  ]}>
                    <Text style={[
                      styles.lessonNumberText,
                      lesson.isCompleted && styles.lessonNumberTextCompleted
                    ]}>
                      {lesson.isCompleted ? icons.check : index + 1}
                    </Text>
                  </View>
                  <View style={styles.lessonInfo}>
                    <View style={styles.lessonHeader}>
                      <Text style={styles.lessonTitle}>{lesson.title}</Text>
                      <View style={[styles.typeBadge, { backgroundColor: lesson.type === 'video' ? colors.knowledge + '20' : colors.learning + '20' }]}>
                        <Text style={[
                          styles.typeText,
                          { color: lesson.type === 'video' ? colors.knowledge : colors.learning }
                        ]}>
                          {lesson.type === 'video' ? icons.video : icons.text}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.lessonDescription}>{lesson.description}</Text>
                    <View style={styles.lessonMeta}>
                      <View style={styles.lessonMetaItem}>
                        <Text style={styles.lessonMetaIcon}>{icons.clock}</Text>
                        <Text style={styles.lessonMetaText}>{formatDuration(lesson.duration)}</Text>
                      </View>
                    </View>
                  </View>
                  <View style={styles.lessonArrow}>
                    <Text style={styles.arrowIcon}>{icons.forward}</Text>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>

          {/* Course Progress */}
          {currentCourse && (
            <View style={styles.progressCard}>
              <View style={styles.progressCardHeader}>
                <Text style={styles.progressLabel}>Course Progress</Text>
                <View style={[styles.progressBadge, { backgroundColor: currentCourse.color + '20' }]}>
                  <Text style={[styles.progressBadgeText, { color: currentCourse.color }]}>
                    {currentCourse.progress}%
                  </Text>
                </View>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${currentCourse.progress}%`, backgroundColor: currentCourse.color }]} />
              </View>
              <View style={styles.progressStats}>
                <Text style={styles.progressStat}>{currentCourse.completedLessons}/{currentCourse.lessonsCount} lessons</Text>
                <Text style={styles.progressStat}>{currentCourse.progress}% complete</Text>
              </View>
            </View>
          )}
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
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.7)',
  },
  content: {
    padding: spacing.lg,
  },
  courseScroll: {
    marginBottom: spacing.lg,
  },
  courseChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.sm,
    marginRight: spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  courseChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  courseChipIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  courseChipIconText: {
    fontSize: 16,
  },
  courseChipText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  courseChipTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  lessonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  lessonNumber: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  lessonNumberCompleted: {
    backgroundColor: colors.learning,
  },
  lessonNumberText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textSecondary,
  },
  lessonNumberTextCompleted: {
    color: colors.card,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  lessonTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
  },
  typeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
    marginLeft: spacing.sm,
  },
  typeText: {
    fontSize: fontSize.xs,
  },
  lessonDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    lineHeight: 20,
  },
  lessonMeta: {
    flexDirection: 'row',
  },
  lessonMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  lessonMetaIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  lessonMetaText: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  lessonArrow: {
    marginLeft: spacing.md,
  },
  arrowIcon: {
    fontSize: 20,
    color: colors.textSecondary,
  },
  progressCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  progressCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressLabel: {
    fontSize: fontSize.base,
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
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressStat: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontWeight: '500',
  },
});

export default LessonsScreen;
