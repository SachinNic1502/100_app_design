import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWorkoutStore } from '../store/workoutStore';
import TextIcon from '../components/TextIcon';

const PlansScreen = ({ navigation }) => {
  const { favorites } = useWorkoutStore();

  // Animation values
  const featuredAnim = useRef(new Animated.Value(0)).current;
  const plansAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Featured animation
    Animated.timing(featuredAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Plans animation with delay
    Animated.timing(plansAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const workoutPlans = [
    {
      id: 1,
      name: 'Beginner Full Body',
      description: 'Perfect for those just starting out',
      duration: 45,
      days: 3,
      difficulty: 'easy',
      icon: icons.fullBody,
    },
    {
      id: 2,
      name: 'Strength Builder',
      description: 'Build muscle and increase strength',
      duration: 60,
      days: 4,
      difficulty: 'medium',
      icon: icons.strength,
    },
    {
      id: 3,
      name: 'HIIT Cardio Blast',
      description: 'High intensity interval training',
      duration: 30,
      days: 5,
      difficulty: 'hard',
      icon: icons.hiit,
    },
    {
      id: 4,
      name: 'Advanced Hypertrophy',
      description: 'Maximum muscle growth program',
      duration: 75,
      days: 6,
      difficulty: 'extreme',
      icon: icons.strength,
    },
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return colors.success;
      case 'medium': return colors.warning;
      case 'hard': return colors.error;
      case 'extreme': return colors.secondary;
      default: return colors.textSecondary;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Workout Plans</Text>
        <TouchableOpacity style={styles.createButton}>
          <TextIcon name={icons.add} size={20} color={colors.surface} />
          <Text style={styles.createButtonText}>Create Plan</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Featured Plan */}
        <Animated.View style={[
          styles.section,
          {
            opacity: featuredAnim,
            transform: [{ translateY: featuredAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <TouchableOpacity style={styles.featuredCard}>
            <View style={styles.featuredIcon}>
              <TextIcon name={icons.trophy} size={48} color={colors.surface} />
            </View>
            <View style={styles.featuredInfo}>
              <Text style={styles.featuredName}>12-Week Transformation</Text>
              <Text style={styles.featuredDesc}>Complete body transformation program</Text>
              <View style={styles.featuredStats}>
                <Text style={styles.featuredStat}>📅 12 weeks</Text>
                <Text style={styles.featuredStat}>🔥 Advanced</Text>
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* All Plans */}
        <Animated.View style={[
          styles.section,
          {
            opacity: plansAnim,
            transform: [{ translateY: plansAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>All Plans</Text>
          {workoutPlans.map(plan => (
            <TouchableOpacity
              key={plan.id}
              style={styles.planCard}
              onPress={() => navigation.navigate('ActiveWorkout', { plan })}
            >
              <View style={[styles.planIcon, { backgroundColor: getDifficultyColor(plan.difficulty) + '20' }]}>
                <TextIcon name={plan.icon} size={28} color={getDifficultyColor(plan.difficulty)} />
              </View>
              <View style={styles.planInfo}>
                <Text style={styles.planName}>{plan.name}</Text>
                <Text style={styles.planDesc}>{plan.description}</Text>
                <View style={styles.planMeta}>
                  <Text style={styles.planMetaText}>{plan.duration} min</Text>
                  <Text style={styles.planMetaText}>{plan.days} days/week</Text>
                </View>
              </View>
              <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(plan.difficulty) + '20' }]}>
                <Text style={[styles.difficultyText, { color: getDifficultyColor(plan.difficulty) }]}>
                  {plan.difficulty}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    gap: spacing.xs,
  },
  createButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.surface,
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  featuredCard: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadowLarge,
  },
  featuredIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  featuredInfo: {
    flex: 1,
  },
  featuredName: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.surface,
  },
  featuredDesc: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  featuredStats: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  featuredStat: {
    fontSize: fontSize.sm,
    color: colors.surface,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  planIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  planInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  planName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  planDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  planMeta: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  planMetaText: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
  difficultyBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadius / 2,
  },
  difficultyText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});

export default PlansScreen;
