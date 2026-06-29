import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useYogaStore, SESSIONS } from '../store/yogaStore';
import TextIcon from '../components/TextIcon';

const HomeScreen = () => {
  const { 
    currentSession,
    isSessionActive,
    sessionTimer,
    totalSessions,
    totalTime,
    currentStreak,
    weeklyGoal,
    startSession,
    stopSession,
    updateTimer,
    getWeeklyStats,
  } = useYogaStore();
  
  const [breathAnim] = useState(new Animated.Value(1));
  const weeklyStats = getWeeklyStats();
  
  // Breathing animation
  useEffect(() => {
    const breathe = Animated.loop(
      Animated.sequence([
        Animated.timing(breathAnim, {
          toValue: 1.2,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(breathAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    breathe.start();
    return () => breathe.stop();
  }, []);
  
  // Update session timer
  useEffect(() => {
    let interval;
    if (isSessionActive) {
      interval = setInterval(updateTimer, 1000);
    }
    return () => clearInterval(interval);
  }, [isSessionActive]);
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const getSessionIcon = (sessionId) => {
    const session = SESSIONS.find(s => s.id === sessionId);
    return session?.icon || icons.meditation;
  };
  
  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner': return colors.beginner;
      case 'intermediate': return colors.intermediate;
      case 'advanced': return colors.advanced;
      default: return colors.primary;
    }
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>YogaFlow</Text>
            <Text style={styles.subtitle}>Your daily yoga practice</Text>
            <Animated.View style={[styles.breathCircle, { transform: [{ scale: breathAnim }] }]}>
              <TextIcon name={icons.om} size={32} color={colors.textLight} />
            </Animated.View>
          </View>
        </LinearGradient>
        
        {/* Current Session */}
        {isSessionActive && currentSession && (
          <View style={styles.activeSessionSection}>
            <View style={styles.activeSessionCard}>
              <View style={styles.sessionHeader}>
                <Text style={styles.sessionIcon}>{getSessionIcon(currentSession.id)}</Text>
                <View style={styles.sessionInfo}>
                  <Text style={styles.sessionTitle}>{currentSession.name}</Text>
                  <Text style={styles.sessionTime}>{formatTime(sessionTimer)}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.stopBtn}
                  onPress={stopSession}
                >
                  <TextIcon name={icons.stop} size={20} color={colors.error} />
                </TouchableOpacity>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { 
                  width: `${((currentSession.poses.indexOf(currentSession.currentPose || '') + 1) / currentSession.poses.length) * 100}%` 
                }]} />
              </View>
            </View>
          </View>
        )}
        
        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <TextIcon name={icons.fire} size={28} color={colors.warning} />
              <Text style={styles.statValue}>{currentStreak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.calendar} size={28} color={colors.info} />
              <Text style={styles.statValue}>{totalSessions}</Text>
              <Text style={styles.statLabel}>Total Sessions</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.duration} size={28} color={colors.success} />
              <Text style={styles.statValue}>{Math.floor(totalTime / 60)}</Text>
              <Text style={styles.statLabel}>Minutes</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.chart} size={28} color={colors.secondary} />
              <Text style={styles.statValue}>{weeklyStats.sessions}</Text>
              <Text style={styles.statLabel}>This Week</Text>
            </View>
          </View>
        </View>
        
        {/* Quick Sessions */}
        <View style={styles.sessionsSection}>
          <Text style={styles.sectionTitle}>Quick Sessions</Text>
          <View style={styles.sessionsGrid}>
            {SESSIONS.slice(0, 4).map((session) => (
              <TouchableOpacity
                key={session.id}
                style={[styles.sessionCard, { 
                  backgroundColor: getLevelColor(session.level) + '15',
                  borderColor: getLevelColor(session.level),
                }]}
                onPress={() => startSession(session.id)}
                disabled={isSessionActive}
              >
                <Text style={styles.sessionCardIcon}>{session.icon}</Text>
                <Text style={styles.sessionCardTitle}>{session.name}</Text>
                <Text style={styles.sessionCardDuration}>{session.duration} min</Text>
                <View style={[styles.levelBadge, { backgroundColor: getLevelColor(session.level) + '30' }]}>
                  <Text style={[styles.levelText, { color: getLevelColor(session.level) }]}>
                    {session.level}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Weekly Progress */}
        <View style={styles.progressSection}>
          <Text style={styles.sectionTitle}>Weekly Progress</Text>
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Goal: {weeklyGoal} sessions</Text>
              <Text style={styles.progressValue}>{weeklyStats.sessions} / {weeklyGoal}</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { 
                width: `${Math.min((weeklyStats.sessions / weeklyGoal) * 100, 100)}%` 
              }]} />
            </View>
            <Text style={styles.progressSubtitle}>
              {weeklyStats.sessions >= weeklyGoal 
                ? '🎉 Weekly goal achieved!' 
                : `${weeklyGoal - weeklyStats.sessions} more to go`}
            </Text>
          </View>
        </View>
        
        {/* Daily Inspiration */}
        <View style={styles.inspirationSection}>
          <View style={styles.inspirationCard}>
            <TextIcon name={icons.lotus} size={32} color={colors.primary} />
            <Text style={styles.inspirationText}>
              "The pose begins when you want to leave it."
            </Text>
            <Text style={styles.inspirationAuthor}>— B.K.S. Iyengar</Text>
          </View>
        </View>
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
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContent: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  breathCircle: {
    marginTop: spacing.lg,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeSessionSection: {
    padding: spacing.lg,
    marginTop: -20,
  },
  activeSessionCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadowLarge,
  },
  sessionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sessionIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sessionTime: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.xs,
  },
  stopBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.error + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.borderLight,
    borderRadius: 3,
  },
  progressFill: {
    height: 6,
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  statsSection: {
    padding: spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  sessionsSection: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  sessionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  sessionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    ...layout.shadow,
  },
  sessionCardIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  sessionCardTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  sessionCardDuration: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  levelBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    marginTop: spacing.sm,
  },
  levelText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  progressSection: {
    padding: spacing.lg,
  },
  progressCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  progressTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  progressValue: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  progressSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  inspirationSection: {
    padding: spacing.lg,
  },
  inspirationCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  inspirationText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.primaryDark,
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: spacing.md,
    lineHeight: 24,
  },
  inspirationAuthor: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
});

export default HomeScreen;
