import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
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

const TimerScreen = ({ route, navigation }) => {
  const { startBreak, completeBreak, cancelBreak, settings } = useEyeStore();
  
  const { duration = 20, type = 'quick' } = route.params || {};
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(true);
  const [completed, setCompleted] = useState(false);
  
  const progressAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let interval;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          const newTime = prev - 1;
          if (newTime <= 0) {
            handleComplete();
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: timeLeft / duration,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [timeLeft, duration]);

  useEffect(() => {
    if (isActive) {
      Animated.loop(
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
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isActive]);

  const handleComplete = () => {
    setIsActive(false);
    setCompleted(true);
    completeBreak();
  };

  const handleCancel = () => {
    setIsActive(false);
    cancelBreak();
    navigation.goBack();
  };

  const handleRestart = () => {
    setTimeLeft(duration);
    setIsActive(true);
    setCompleted(false);
  };

  const handleFinish = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerIcon}>{icons.timer}</Text>
          <Text style={styles.headerTitle}>
            {type === '202020' ? '20-20-20 Rule' : 'Eye Break'}
          </Text>
        </View>

        {/* Timer Display */}
        <Animated.View style={[
          styles.timerContainer,
          { transform: [{ scale: pulseAnim }] }
        ]}>
          <Animated.View 
            style={[
              styles.progressBar,
              { width: `${(timeLeft / duration) * 100}%` }
            ]} 
          />
          <Text style={styles.timerValue}>{timeLeft}</Text>
          <Text style={styles.timerLabel}>seconds</Text>
        </Animated.View>

        {/* Instructions */}
        {!completed ? (
          <View style={styles.instructionsCard}>
            <Text style={styles.instructionTitle}>
              {type === '202020' ? 'Look away from your screen' : 'Relax your eyes'}
            </Text>
            <Text style={styles.instructionText}>
              {type === '202020' 
                ? 'Focus on an object 20 feet away. Blink naturally and breathe deeply.'
                : 'Close your eyes gently and take deep breaths. Let your eye muscles relax.'}
            </Text>
          </View>
        ) : (
          <View style={styles.completedCard}>
            <Text style={styles.completedIcon}>{icons.healthy}</Text>
            <Text style={styles.completedTitle}>Break Complete!</Text>
            <Text style={styles.completedText}>
              Your eyes have had a good rest. Continue working or take another break.
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actions}>
          {!completed ? (
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity style={styles.restartButton} onPress={handleRestart}>
                <Text style={styles.restartButtonText}>Restart</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
                <Text style={styles.finishButtonText}>Done</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
  headerIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  timerContainer: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    position: 'relative',
    ...layout.shadowLarge,
    overflow: 'hidden',
  },
  progressBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: 8,
    backgroundColor: colors.primary,
  },
  timerValue: {
    fontSize: 80,
    fontWeight: 'bold',
    color: colors.primary,
  },
  timerLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  instructionsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...layout.shadow,
  },
  instructionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  instructionText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  completedCard: {
    backgroundColor: colors.eyeHealthy + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.eyeHealthy,
  },
  completedIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  completedTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.eyeHealthy,
    marginBottom: spacing.sm,
  },
  completedText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: colors.error + '20',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.error,
  },
  cancelButtonText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.error,
  },
  restartButton: {
    flex: 1,
    backgroundColor: colors.primary + '20',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  restartButtonText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.primary,
  },
  finishButton: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
  },
  finishButtonText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.surface,
  },
});

export default TimerScreen;
