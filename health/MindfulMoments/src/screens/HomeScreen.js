import React, { useEffect, useRef } from 'react';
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

const HomeScreen = ({ navigation }) => {
  const {
    profile,
    stats,
    getTodayMinutes,
    getTodaySessions,
    settings,
  } = useMindfulnessStore();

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

  const todayMinutes = getTodayMinutes();
  const todaySessions = getTodaySessions();
  const progress = Math.min((todayMinutes / profile.dailyGoal) * 100, 100);

  return (
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.header}
        >
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.greeting}>Hello, {profile.name || 'there'}! 🧘</Text>
            <Text style={styles.subtitle}>Find your inner peace today</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Daily Progress */}
          <View style={styles.progressCard}>
            <Text style={styles.progressTitle}>{icons.progress} Daily Progress</Text>
            <View style={styles.progressContainer}>
              <Text style={styles.progressValue}>{todayMinutes.toFixed(2)}</Text>
              <Text style={styles.progressLabel}>/ {profile.dailyGoal} min</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>{progress.toFixed(2)}% complete</Text>
          </View>

          {/* Quick Stats */}
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>{icons.timer}</Text>
              <Text style={styles.statValue}>{todaySessions}</Text>
              <Text style={styles.statLabel}>Sessions</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>{icons.streak}</Text>
              <Text style={styles.statValue}>{stats.currentStreak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>{icons.achievement}</Text>
              <Text style={styles.statValue}>{stats.sessionsCompleted}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity
                style={styles.actionCard}
                onPress={() => navigation.navigate('Breathing')}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.calm + '20' }]}>
                  <Text style={styles.actionIcon}>{icons.breathing}</Text>
                </View>
                <Text style={styles.actionTitle}>Breathing</Text>
                <Text style={styles.actionSubtitle}>4 exercises</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionCard}
                onPress={() => navigation.navigate('Meditation')}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.primary + '20' }]}>
                  <Text style={styles.actionIcon}>{icons.meditation}</Text>
                </View>
                <Text style={styles.actionTitle}>Meditation</Text>
                <Text style={styles.actionSubtitle}>5 sessions</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionCard}
                onPress={() => navigation.navigate('Journal')}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.serene + '20' }]}>
                  <Text style={styles.actionIcon}>{icons.journal}</Text>
                </View>
                <Text style={styles.actionTitle}>Journal</Text>
                <Text style={styles.actionSubtitle}>Reflect & write</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionCard}
                onPress={() => navigation.navigate('Profile')}
              >
                <View style={[styles.actionIconContainer, { backgroundColor: colors.nature + '20' }]}>
                  <Text style={styles.actionIcon}>{icons.settings}</Text>
                </View>
                <Text style={styles.actionTitle}>Settings</Text>
                <Text style={styles.actionSubtitle}>Preferences</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Daily Quote */}
          <View style={styles.quoteCard}>
            <Text style={styles.quoteIcon}>{icons.lotus}</Text>
            <Text style={styles.quoteText}>
              "The present moment is the only moment available to us, and it is the door to all moments."
            </Text>
            <Text style={styles.quoteAuthor}>— Thich Nhat Hanh</Text>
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
  greeting: {
    fontSize: fontSize.lg,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
  },
  progressCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  progressTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: spacing.sm,
  },
  progressValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.primary,
  },
  progressLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  progressText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadow,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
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
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionCard: {
    width: (width - spacing.lg * 3) / 2,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    ...layout.shadow,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionIcon: {
    fontSize: 24,
  },
  actionTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  actionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  quoteCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  quoteIcon: {
    fontSize: 32,
    marginBottom: spacing.md,
  },
  quoteText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 24,
    marginBottom: spacing.sm,
  },
  quoteAuthor: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    textAlign: 'right',
  },
});

export default HomeScreen;
