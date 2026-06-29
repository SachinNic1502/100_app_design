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

const MeditationScreen = ({ navigation }) => {
  const { meditations, addMeditationSession, getMeditationProgress } = useMindfulnessStore();
  const [selectedMeditation, setSelectedMeditation] = useState(null);
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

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

  const startMeditation = (meditation) => {
    setSelectedMeditation(meditation);
    setTimeLeft(meditation.duration * 60);
    setTimerActive(true);
  };

  const completeMeditation = () => {
    if (selectedMeditation) {
      addMeditationSession({
        meditationId: selectedMeditation.id,
        meditationName: selectedMeditation.name,
        duration: selectedMeditation.duration,
        completed: true,
      });
    }
    setTimerActive(false);
    setSelectedMeditation(null);
  };

  const cancelMeditation = () => {
    setTimerActive(false);
    setSelectedMeditation(null);
  };

  useEffect(() => {
    let interval;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            completeMeditation();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getMeditationIcon = (iconName) => icons[iconName] || icons.meditation;

  return (
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.meditation}</Text>
            <Text style={styles.headerTitle}>Meditation</Text>
            <Text style={styles.headerSubtitle}>Find inner peace</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Timer Display */}
          {timerActive && selectedMeditation && (
            <View style={styles.timerCard}>
              <Text style={styles.timerMeditationName}>{selectedMeditation.name}</Text>
              <Text style={styles.timerValue}>{formatTime(timeLeft)}</Text>
              <Text style={styles.timerLabel}>remaining</Text>
              <TouchableOpacity style={styles.cancelButton} onPress={cancelMeditation}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Meditation List */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Meditation Sessions</Text>
            {meditations.map((meditation) => {
              const progress = isMounted ? getMeditationProgress(meditation.id) : 0;
              return (
                <TouchableOpacity
                  key={meditation.id}
                  style={styles.meditationCard}
                  onPress={() => !timerActive && startMeditation(meditation)}
                  disabled={timerActive}
                >
                  <View style={[styles.meditationIconContainer, { backgroundColor: colors.primary + '20' }]}>
                    <Text style={styles.meditationIcon}>{getMeditationIcon(meditation.icon)}</Text>
                  </View>
                  <View style={styles.meditationInfo}>
                    <Text style={styles.meditationName}>{meditation.name}</Text>
                    <Text style={styles.meditationDescription}>{meditation.description}</Text>
                    <View style={styles.meditationMeta}>
                      <Text style={styles.meditationDuration}>{icons.clock} {meditation.duration} min</Text>
                      <Text style={styles.meditationProgress}>{progress}x completed</Text>
                    </View>
                  </View>
                  <Text style={styles.meditationArrow}>{timerActive ? '⏸️' : '▶️'}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Tips */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>{icons.tip} Meditation Tips</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Find a quiet, comfortable space</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Start with shorter sessions and gradually increase</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Focus on your breath or a mantra</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Be patient with wandering thoughts</Text>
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
  timerMeditationName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  timerValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  timerLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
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
  meditationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  meditationIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  meditationIcon: {
    fontSize: 28,
  },
  meditationInfo: {
    flex: 1,
  },
  meditationName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  meditationDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  meditationMeta: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  meditationDuration: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  meditationProgress: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  meditationArrow: {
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

export default MeditationScreen;
