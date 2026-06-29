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

const LessonDetailScreen = ({ navigation, route }: any) => {
  const { lessons, getLessonById, completeLesson, currentCourse } = useInvestStore();
  const { lessonId } = route.params;
  
  const lesson = getLessonById(lessonId);
  const [isCompleted, setIsCompleted] = useState(lesson?.isCompleted || false);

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

  const handleCompleteLesson = () => {
    if (!isCompleted) {
      completeLesson(lessonId);
      setIsCompleted(true);
    }
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  if (!lesson) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Lesson not found</Text>
      </View>
    );
  }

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
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Text style={styles.backIcon}>{icons.back}</Text>
            </TouchableOpacity>
            <View style={styles.headerInfo}>
              <View style={[styles.typeBadge, { backgroundColor: lesson.type === 'video' ? colors.knowledge + '20' : colors.learning + '20' }]}>
                <Text style={[styles.typeText, { color: lesson.type === 'video' ? colors.knowledge : colors.learning }]}>
                  {lesson.type === 'video' ? icons.video : icons.text}
                </Text>
              </View>
              <Text style={styles.headerTitle}>{lesson.title}</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Lesson Meta */}
          <View style={styles.metaCard}>
            <View style={styles.metaItem}>
              <Text style={styles.metaIcon}>{icons.clock}</Text>
              <View>
                <Text style={styles.metaLabel}>Duration</Text>
                <Text style={styles.metaValue}>{formatDuration(lesson.duration)}</Text>
              </View>
            </View>
            <View style={styles.metaDivider} />
            <View style={styles.metaItem}>
              <Text style={styles.metaIcon}>{icons.book}</Text>
              <View>
                <Text style={styles.metaLabel}>Type</Text>
                <Text style={styles.metaValue}>{lesson.type}</Text>
              </View>
            </View>
          </View>

          {/* Lesson Content */}
          <View style={styles.contentCard}>
            <Text style={styles.sectionTitle}>Lesson Content</Text>
            <Text style={styles.description}>{lesson.description}</Text>
            
            {lesson.content && (
              <View style={styles.contentBlock}>
                <Text style={styles.contentText}>{lesson.content}</Text>
              </View>
            )}
          </View>

          {/* Course Info */}
          {currentCourse && (
            <View style={styles.courseCard}>
              <Text style={styles.courseLabel}>Course</Text>
              <Text style={styles.courseTitle}>{currentCourse.title}</Text>
              <View style={styles.courseProgress}>
                <View style={styles.courseProgressBar}>
                  <View style={[styles.courseProgressFill, { width: `${currentCourse.progress}%`, backgroundColor: currentCourse.color }]} />
                </View>
                <Text style={styles.courseProgressText}>{currentCourse.progress}%</Text>
              </View>
            </View>
          )}

          {/* Complete Button */}
          <TouchableOpacity
            style={[styles.completeButton, isCompleted && styles.completeButtonCompleted]}
            onPress={handleCompleteLesson}
            disabled={isCompleted}
          >
            <LinearGradient 
              colors={isCompleted ? [colors.learning, colors.learning] : [colors.primary, colors.primaryDark]}
              style={styles.completeButtonGradient}
            >
              <Text style={styles.completeButtonText}>
                {isCompleted ? `${icons.check} Completed` : 'Mark as Complete'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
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
    paddingTop: spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  backIcon: {
    fontSize: 20,
    color: colors.textPrimary,
  },
  headerInfo: {
    alignItems: 'flex-start',
  },
  typeBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
    marginBottom: spacing.md,
  },
  typeText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  content: {
    padding: spacing.lg,
  },
  metaCard: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  metaItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  metaLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  metaValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  metaDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.md,
  },
  contentCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  contentBlock: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
  },
  contentText: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  courseCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  courseLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  courseTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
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
  courseProgressText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  completeButton: {
    marginBottom: spacing.xl,
  },
  completeButtonCompleted: {
    opacity: 0.7,
  },
  completeButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  completeButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  errorText: {
    fontSize: fontSize.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});

export default LessonDetailScreen;
