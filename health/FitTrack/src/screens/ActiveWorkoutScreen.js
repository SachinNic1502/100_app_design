import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  TextInput,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWorkoutStore } from '../store/workoutStore';
import TextIcon from '../components/TextIcon';

const ActiveWorkoutScreen = ({ navigation, route }) => {
  const screenWidth = Dimensions.get('window').width;
  const {
    isActive,
    isPaused,
    currentExercise,
    currentSet,
    currentReps,
    currentWeight,
    restTimer,
    startWorkout,
    pauseWorkout,
    resumeWorkout,
    stopWorkout,
    completeSet,
    nextExercise,
    updateRestTimer,
  } = useWorkoutStore();

  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const restTimerAnim = useRef(new Animated.Value(0)).current;

  // Calculate derived values
  const isResting = restTimer > 0;
  const progress = currentExercise 
    ? (currentSet - 1) / currentExercise.sets 
    : 0;

  // Sample workout if none provided
  const defaultWorkout = {
    name: 'Quick Workout',
    exercises: [
      { id: 1, name: 'Bench Press', sets: 3, reps: 10 },
      { id: 2, name: 'Squats', sets: 3, reps: 12 },
      { id: 3, name: 'Deadlifts', sets: 3, reps: 8 },
    ],
  };

  const workout = route.params?.workout || route.params?.plan || route.params?.exercise 
    ? { name: route.params.name || 'Workout', exercises: [route.params.exercise || route.params] }
    : defaultWorkout;

  useEffect(() => {
    if (!isActive) {
      startWorkout(workout);
    }
  }, []);

  // Pulse animation for rest timer
  useEffect(() => {
    if (isResting) {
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
  }, [isResting]);

  // Rest timer animation
  useEffect(() => {
    Animated.timing(restTimerAnim, {
      toValue: restTimer > 0 ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [restTimer]);

  useEffect(() => {
    let interval;
    if (isActive && !isPaused && restTimer > 0) {
      interval = setInterval(updateRestTimer, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, isPaused, restTimer]);

  const handleCompleteSet = () => {
    if (reps && weight) {
      completeSet(parseInt(reps), parseFloat(weight));
      setReps('');
      setWeight('');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <TextIcon name={icons.close} size={24} color={colors.surface} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{workout.name}</Text>
          <TouchableOpacity onPress={stopWorkout}>
            <TextIcon name={icons.stop} size={24} color={colors.surface} />
          </TouchableOpacity>
        </View>
        
        {/* Progress */}
        <Animated.View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View style={[
              styles.progressFill,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                  extrapolate: 'clamp'
                })
              }
            ]} />
          </View>
          <Text style={styles.progressText}>
            Exercise {currentSet} of {currentExercise?.sets || 3}
          </Text>
        </Animated.View>
      </LinearGradient>

      {/* Main Content */}
      <View style={styles.content}>
        {isResting ? (
          // Rest Timer View
          <Animated.View style={[
            styles.restContainer,
            {
              opacity: restTimerAnim,
              transform: [
                { scale: pulseAnim },
                { translateY: restTimerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0]
                }) }
              ]
            }
          ]}>
            <Text style={styles.restLabel}>Rest Time</Text>
            <Animated.Text style={[
              styles.restTimer,
              {
                color: restTimerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [colors.textSecondary, colors.primary]
                })
              }
            ]}>
              {formatTime(restTimer)}
            </Animated.Text>
            <Text style={styles.restSubtitle}>Next: {currentExercise?.name}</Text>
            <TouchableOpacity 
              style={styles.skipRestButton}
              onPress={() => updateRestTimer()}
            >
              <Text style={styles.skipRestText}>Skip Rest</Text>
            </TouchableOpacity>
          </Animated.View>
        ) : (
          // Active Exercise View
          <>
            <Animated.View style={[
              styles.exerciseCard,
              {
                transform: [{ scale: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.95, 1]
                }) }]
              }
            ]}>
              <TextIcon name={icons.strength} size={48} color={colors.primary} />
              <Text style={styles.exerciseName}>{currentExercise?.name || 'Exercise'}</Text>
              <Text style={styles.setInfo}>Set {currentSet} of {currentExercise?.sets || 3}</Text>
              <Text style={styles.targetReps}>Target: {currentExercise?.reps || 10} reps</Text>
            </Animated.View>

            {/* Input Fields */}
            <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Reps</Text>
                <TextInput
                  style={styles.input}
                  value={reps}
                  onChangeText={setReps}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={colors.textMuted}
                />
              </View>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Weight (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={weight}
                  onChangeText={setWeight}
                  keyboardType="numeric"
                  placeholder="0"
                  placeholderTextColor={colors.textMuted}
                />
              </View>
            </View>

            {/* Action Buttons */}
            <Animated.View style={[
              styles.actions,
              {
                opacity: progressAnim,
                transform: [{ translateY: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [30, 0]
                }) }]
              }
            ]}>
              <TouchableOpacity
                style={[styles.actionButton, styles.completeButton]}
                onPress={handleCompleteSet}
                disabled={!reps || !weight}
              >
                <TextIcon name={icons.check} size={24} color={colors.surface} />
                <Text style={styles.actionButtonText}>Complete Set</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionButton, styles.skipButton]}
                onPress={nextExercise}
              >
                <TextIcon name={icons.skip} size={20} color={colors.textPrimary} />
                <Text style={styles.skipButtonText}>Skip Exercise</Text>
              </TouchableOpacity>
            </Animated.View>
          </>
        )}
      </View>

      {/* Bottom Controls */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.controlBtn}
          onPress={isPaused ? resumeWorkout : pauseWorkout}
        >
          <TextIcon 
            name={isPaused ? icons.play : icons.pause} 
            size={28} 
            color={colors.primary} 
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    paddingTop: 60,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.surface,
  },
  progressContainer: {
    marginTop: spacing.md,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
  },
  progressFill: {
    height: 6,
    backgroundColor: colors.surface,
    borderRadius: 3,
  },
  progressText: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  restContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  restLabel: {
    fontSize: fontSize.lg,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  restTimer: {
    fontSize: 72,
    fontWeight: 'bold',
    marginVertical: spacing.lg,
  },
  restSubtitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  skipRestButton: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius,
  },
  skipRestText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  exerciseCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  exerciseName: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  setInfo: {
    fontSize: fontSize.lg,
    color: colors.primary,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  targetReps: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.xl,
  },
  inputWrapper: {
    flex: 1,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    fontSize: fontSize.xxl,
    textAlign: 'center',
    color: colors.textPrimary,
    ...layout.shadow,
  },
  actions: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    gap: spacing.sm,
  },
  completeButton: {
    backgroundColor: colors.success,
    ...layout.shadowLarge,
  },
  actionButtonText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.surface,
  },
  skipButton: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  skipButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  bottomBar: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
  },
  controlBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    ...layout.shadow,
  },
});

export default ActiveWorkoutScreen;
