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
import { useMindfulnessStore } from '../store/mindfulnessStore';

const { width } = Dimensions.get('window');

const BreathingScreen = ({ navigation }) => {
  const { breathingExercises, addBreathingSession, getBreathingProgress } = useMindfulnessStore();
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [timerActive, setTimerActive] = useState(false);
  const [phase, setPhase] = useState(0);
  const [phaseTime, setPhaseTime] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const breatheAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setIsMounted(true);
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
    return () => setIsMounted(false);
  }, []);

  const startExercise = (exercise) => {
    setSelectedExercise(exercise);
    setPhase(0);
    setPhaseTime(exercise.pattern[0]);
    setTimerActive(true);
  };

  const completeExercise = () => {
    if (selectedExercise) {
      addBreathingSession({
        exerciseId: selectedExercise.id,
        exerciseName: selectedExercise.name,
        duration: selectedExercise.duration,
        completed: true,
      });
    }
    setTimerActive(false);
    setSelectedExercise(null);
  };

  const cancelExercise = () => {
    setTimerActive(false);
    setSelectedExercise(null);
  };

  useEffect(() => {
    let interval;
    if (timerActive && selectedExercise && phaseTime > 0) {
      interval = setInterval(() => {
        setPhaseTime((prev) => {
          if (prev <= 1) {
            const nextPhase = phase + 1;
            if (nextPhase >= selectedExercise.pattern.length) {
              completeExercise();
              return 0;
            }
            setPhase(nextPhase);
            return selectedExercise.pattern[nextPhase];
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, selectedExercise, phase, phaseTime]);

  const animationRef = useRef(null);

  useEffect(() => {
    if (timerActive && selectedExercise) {
      const duration = (selectedExercise.pattern[phase] || 2) * 500;
      animationRef.current = Animated.loop(
        Animated.sequence([
          Animated.timing(breatheAnim, {
            toValue: 1.5,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(breatheAnim, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
        ])
      );
      animationRef.current.start();
    } else {
      if (animationRef.current) {
        animationRef.current.stop();
      }
      breatheAnim.setValue(1);
    }
    return () => {
      if (animationRef.current) {
        animationRef.current.stop();
      }
    };
  }, [timerActive, phase, selectedExercise]);

  const getPhaseLabel = () => {
    if (!selectedExercise) return '';
    const labels = ['Inhale', 'Hold', 'Exhale', 'Hold'];
    return labels[phase] || 'Breathe';
  };

  const getExerciseIcon = (iconName) => icons[iconName] || icons.breathing;

  return (
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.breathing}</Text>
            <Text style={styles.headerTitle}>Breathing Exercises</Text>
            <Text style={styles.headerSubtitle}>Find your calm</Text>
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
              <Animated.View style={{ transform: [{ scale: breatheAnim }] }}>
                <View style={styles.breathCircle}>
                  <Text style={styles.timerValue}>{phaseTime}</Text>
                  <Text style={styles.timerPhase}>{getPhaseLabel()}</Text>
                </View>
              </Animated.View>
              <TouchableOpacity style={styles.cancelButton} onPress={cancelExercise}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Exercise List */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Exercises</Text>
            {breathingExercises.map((exercise) => {
              const progress = isMounted ? getBreathingProgress(exercise.id) : 0;
              return (
                <TouchableOpacity
                  key={exercise.id}
                  style={styles.exerciseCard}
                  onPress={() => !timerActive && startExercise(exercise)}
                  disabled={timerActive}
                >
                  <View style={[styles.exerciseIconContainer, { backgroundColor: colors.calm + '20' }]}>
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

          {/* Tips */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>{icons.tip} Breathing Tips</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Find a comfortable position and relax your shoulders</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Breathe through your nose when possible</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Focus on the sensation of your breath</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Practice daily for best results</Text>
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
    marginBottom: spacing.lg,
  },
  breathCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  timerValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.primary,
  },
  timerPhase: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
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

export default BreathingScreen;
