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

const ExercisesScreen = ({ navigation }) => {
  const { exercises, addExercise, getExerciseProgress, updateStreak } = useEyeStore();
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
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

  const startExercise = (exercise) => {
    setSelectedExercise(exercise);
    setTimeLeft(exercise.duration);
    setTimerActive(true);
  };

  const completeExercise = () => {
    if (selectedExercise) {
      addExercise({
        exerciseId: selectedExercise.id,
        exerciseName: selectedExercise.name,
        duration: selectedExercise.duration,
        completed: true,
      });
      updateStreak();
    }
    setTimerActive(false);
    setSelectedExercise(null);
    setTimeLeft(0);
  };

  const cancelExercise = () => {
    setTimerActive(false);
    setSelectedExercise(null);
    setTimeLeft(0);
  };

  useEffect(() => {
    let interval;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            completeExercise();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const getExerciseIcon = (iconName) => icons[iconName] || icons.exercises;

  return (
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.exercises}</Text>
            <Text style={styles.headerTitle}>Eye Exercises</Text>
            <Text style={styles.headerSubtitle}>Improve your eye health</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Timer Display */}
          {timerActive && selectedExercise && (
            <View style={styles.timerCard}>
              <Text style={styles.timerExerciseName}>{selectedExercise.name}</Text>
              <Text style={styles.timerValue}>{timeLeft}s</Text>
              <Text style={styles.timerLabel}>remaining</Text>
              <View style={styles.timerButtons}>
                <TouchableOpacity style={styles.cancelButton} onPress={cancelExercise}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Exercise List */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Exercises</Text>
            {exercises.map((exercise) => {
              const progress = getExerciseProgress(exercise.id);
              return (
                <TouchableOpacity
                  key={exercise.id}
                  style={styles.exerciseCard}
                  onPress={() => !timerActive && startExercise(exercise)}
                  disabled={timerActive}
                >
                  <View style={[styles.exerciseIconContainer, { backgroundColor: colors.primary + '20' }]}>
                    <Text style={styles.exerciseIcon}>{getExerciseIcon(exercise.icon)}</Text>
                  </View>
                  <View style={styles.exerciseInfo}>
                    <Text style={styles.exerciseName}>{exercise.name}</Text>
                    <Text style={styles.exerciseDescription}>{exercise.description}</Text>
                    <View style={styles.exerciseMeta}>
                      <Text style={styles.exerciseDuration}>{icons.clock} {exercise.duration}s</Text>
                      <Text style={styles.exerciseProgress}>{progress}x completed</Text>
                    </View>
                  </View>
                  <Text style={styles.exerciseArrow}>{timerActive ? '⏸️' : '▶️'}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Tips Section */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>{icons.tip} Exercise Tips</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>
                Perform exercises in a well-lit room to reduce eye strain
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>
                Start slowly and gradually increase duration
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>
                Consistency is key - try to exercise daily
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>
                Stop if you feel any discomfort or pain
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
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  timerCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...layout.shadowLarge,
  },
  timerExerciseName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  timerValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  timerLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  timerButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  cancelButton: {
    backgroundColor: colors.error + '20',
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  cancelButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.error,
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
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  exerciseIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  exerciseIcon: {
    fontSize: 28,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  exerciseDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  exerciseMeta: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  exerciseDuration: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  exerciseProgress: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  exerciseArrow: {
    fontSize: 24,
    color: colors.primary,
  },
  tipsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  tipsTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  tipBullet: {
    fontSize: fontSize.lg,
    color: colors.primary,
    marginRight: spacing.sm,
    lineHeight: 24,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 24,
  },
});

export default ExercisesScreen;
