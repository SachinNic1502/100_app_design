import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMeditationStore } from '../store/meditationStore';
import TextIcon from '../components/TextIcon';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const {
    isPlaying,
    isPaused,
    currentTime,
    duration,
    startSession,
    pauseSession,
    resumeSession,
    stopSession,
    updateTimer,
    setDuration,
    selectedSound,
  } = useMeditationStore();

  // Local state for breathing animation (not in store to prevent re-renders)
  const [breathingPhase, setBreathingPhase] = useState('inhale');
  const [breathingCycle, setBreathingCycle] = useState(0);
  const breathingPhaseRef = useRef('inhale');

  // Animation values
  const breathingScale = useRef(new Animated.Value(1)).current;
  const breathingOpacity = useRef(new Animated.Value(0.3)).current;
  const pulseValue = useRef(new Animated.Value(1)).current;

  const [selectedDuration, setSelectedDuration] = useState(duration);

  // Breathing animation
  useEffect(() => {
    if (isPlaying && !isPaused) {
      const breathingDuration = 4000; // 4 seconds per phase
      
      const animateBreathing = () => {
        Animated.sequence([
          // Inhale
          Animated.parallel([
            Animated.timing(breathingScale, {
              toValue: 1.5,
              duration: breathingDuration,
              useNativeDriver: true,
            }),
            Animated.timing(breathingOpacity, {
              toValue: 0.8,
              duration: breathingDuration,
              useNativeDriver: true,
            }),
          ]),
          // Hold
          Animated.delay(1000),
          // Exhale
          Animated.parallel([
            Animated.timing(breathingScale, {
              toValue: 1,
              duration: breathingDuration,
              useNativeDriver: true,
            }),
            Animated.timing(breathingOpacity, {
              toValue: 0.3,
              duration: breathingDuration,
              useNativeDriver: true,
            }),
          ]),
          // Rest
          Animated.delay(1000),
        ]).start(() => {
          // Update breathing phase using ref (doesn't trigger re-render)
          const phases = ['inhale', 'hold', 'exhale', 'rest'];
          const currentPhaseIndex = phases.indexOf(breathingPhaseRef.current);
          const nextPhaseIndex = (currentPhaseIndex + 1) % phases.length;
          
          breathingPhaseRef.current = phases[nextPhaseIndex];
          setBreathingPhase(phases[nextPhaseIndex]); // Update UI only
          if (nextPhaseIndex === 0) {
            setBreathingCycle(prev => prev + 1);
          }
          
          // Continue animation if still playing
          if (isPlaying && !isPaused) {
            animateBreathing();
          }
        });
      };

      animateBreathing();
    }
  }, [isPlaying, isPaused]);

  // Pulse animation for play button
  useEffect(() => {
    if (isPlaying && !isPaused) {
      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseValue, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseValue, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      pulseAnimation.start();
      return () => pulseAnimation.stop();
    }
  }, [isPlaying, isPaused]);

  // Timer
  useEffect(() => {
    let interval;
    if (isPlaying && !isPaused) {
      interval = setInterval(updateTimer, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isPaused, updateTimer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getBreathingInstruction = () => {
    switch (breathingPhase) {
      case 'inhale':
        return 'Breathe In';
      case 'hold':
        return 'Hold';
      case 'exhale':
        return 'Breathe Out';
      case 'rest':
        return 'Rest';
      default:
        return 'Ready';
    }
  };

  const handleStart = () => {
    const sessionData = {
      type: 'mindfulness',
      sound: selectedSound,
      duration: selectedDuration,
    };
    setDuration(selectedDuration);
    startSession(sessionData);
  };

  const handlePause = () => {
    if (isPaused) {
      resumeSession();
    } else {
      pauseSession();
    }
  };

  const handleStop = () => {
    stopSession();
  };

  const durationOptions = [
    { label: '3 min', value: 180, icon: 'timer' },
    { label: '5 min', value: 300, icon: 'timer' },
    { label: '10 min', value: 600, icon: 'timer' },
    { label: '15 min', value: 900, icon: 'timer' },
    { label: '20 min', value: 1200, icon: 'timer' },
  ];

  const soundOptions = [
    { id: 'rain', name: 'Rain', icon: 'waterDrop' },
    { id: 'ocean', name: 'Ocean', icon: 'waves' },
    { id: 'forest', name: 'Forest', icon: 'park' },
    { id: 'piano', name: 'Piano', icon: 'music' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Meditate</Text>
          <TouchableOpacity 
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Stats', { screen: 'Settings' })}
          >
            <TextIcon name={icons.settings} size={24} color={colors.surface} />
          </TouchableOpacity>
        </View>

        {/* Breathing Circle */}
        <View style={styles.breathingContainer}>
          <Animated.View
            style={[
              styles.breathingCircle,
              {
                transform: [{ scale: breathingScale }],
                opacity: breathingOpacity,
              },
            ]}
          >
            <Text style={styles.breathingText}>
              {isPlaying ? getBreathingInstruction() : 'Ready'}
            </Text>
          </Animated.View>
          
          {/* Breathing cycles counter */}
          {isPlaying && (
            <Text style={styles.cyclesText}>
              Cycle {breathingCycle + 1}
            </Text>
          )}
        </View>

        {/* Timer Display */}
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>
            {formatTime(currentTime)}
          </Text>
          <Text style={styles.durationText}>
            / {formatTime(duration)}
          </Text>
        </View>

        {/* Duration Selector */}
        {!isPlaying && (
          <View style={styles.selectionContainer}>
            <Text style={styles.selectionLabel}>Select Duration</Text>
            <View style={styles.durationGrid}>
              {durationOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.durationCard,
                    selectedDuration === option.value && styles.durationCardActive,
                  ]}
                  onPress={() => setSelectedDuration(option.value)}
                >
                  <TextIcon 
                    name={icons.timer} 
                    size={16} 
                    color={selectedDuration === option.value ? colors.primary : colors.surface} 
                  />
                  <Text style={[
                    styles.durationCardText,
                    selectedDuration === option.value && styles.durationCardTextActive,
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Sound Selection */}
            <Text style={styles.selectionLabel}>Background Sound</Text>
            <View style={styles.soundGrid}>
              {soundOptions.map((sound) => (
                <TouchableOpacity
                  key={sound.id}
                  style={[
                    styles.soundCard,
                    selectedSound === sound.id && styles.soundCardActive,
                  ]}
                  onPress={() => useMeditationStore.getState().setSound(sound.id)}
                >
                  <TextIcon 
                    name={sound.icon} 
                    size={20} 
                    color={selectedSound === sound.id ? colors.primary : colors.surface} 
                  />
                  <Text style={[
                    styles.soundCardText,
                    selectedSound === sound.id && styles.soundCardTextActive,
                  ]}>
                    {sound.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Control Buttons */}
        <View style={styles.controlsContainer}>
          {!isPlaying ? (
            <Animated.View style={{ transform: [{ scale: pulseValue }] }}>
              <TouchableOpacity style={styles.playButton} onPress={handleStart}>
                <TextIcon name={icons.play} size={32} color={colors.surface} />
              </TouchableOpacity>
            </Animated.View>
          ) : (
            <View style={styles.activeControls}>
              <TouchableOpacity 
                style={[styles.controlButton, styles.pauseButton]} 
                onPress={handlePause}
              >
                <TextIcon 
                  name={isPaused ? icons.play : icons.pause} 
                  size={24} 
                  color={colors.primary} 
                />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.controlButton, styles.stopButton]} 
                onPress={handleStop}
              >
                <TextIcon name={icons.stop} size={24} color={colors.error} />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => navigation.navigate('Stats')}
          >
            <TextIcon name={icons.trendingUp} size={20} color={colors.primary} />
            <Text style={styles.statText}>Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => navigation.navigate('Library')}
          >
            <TextIcon name={icons.library} size={20} color={colors.primary} />
            <Text style={styles.statText}>Library</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
    fontFamily: typography.headerFont,
  },
  settingsButton: {
    padding: spacing.sm,
    borderRadius: dimensions.borderRadius,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  breathingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  breathingCircle: {
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  breathingText: {
    fontSize: fontSize.xxl,
    fontWeight: '600',
    color: colors.surface,
    textAlign: 'center',
    fontFamily: typography.subHeaderFont,
  },
  cyclesText: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: spacing.md,
    fontFamily: typography.bodyFont,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  timerText: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
    fontFamily: typography.monoFont,
  },
  durationText: {
    fontSize: fontSize.lg,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: typography.monoFont,
  },
  durationContainer: {
    marginBottom: spacing.xl,
  },
  durationLabel: {
    fontSize: fontSize.base,
    color: colors.surface,
    textAlign: 'center',
    marginBottom: spacing.md,
    fontFamily: typography.subHeaderFont,
  },
  selectionContainer: {
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  selectionLabel: {
    fontSize: fontSize.base,
    color: colors.surface,
    marginBottom: spacing.sm,
    fontFamily: typography.subHeaderFont,
    fontWeight: '600',
  },
  durationGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  durationCard: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: dimensions.borderRadius,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    minHeight: 60,
    justifyContent: 'center',
    gap: spacing.xs,
  },
  durationCardActive: {
    backgroundColor: colors.surface,
    borderColor: colors.surface,
    ...layout.shadow,
  },
  durationCardText: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.9)',
    fontFamily: typography.subHeaderFont,
    fontWeight: '600',
  },
  durationCardTextActive: {
    color: colors.primary,
  },
  soundGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  soundCard: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    minHeight: 70,
    justifyContent: 'center',
    gap: spacing.xs,
  },
  soundCardActive: {
    backgroundColor: colors.surface,
    borderColor: colors.surface,
    ...layout.shadow,
  },
  soundCardText: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.9)',
    fontFamily: typography.subHeaderFont,
    fontWeight: '500',
  },
  soundCardTextActive: {
    color: colors.primary,
  },
  controlsContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...layout.shadowLarge,
  },
  activeControls: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...layout.shadow,
  },
  pauseButton: {
    backgroundColor: colors.surface,
  },
  stopButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: dimensions.borderRadius,
    gap: spacing.sm,
  },
  statText: {
    fontSize: fontSize.sm,
    color: colors.surface,
    fontFamily: typography.subHeaderFont,
  },
});

export default HomeScreen;
