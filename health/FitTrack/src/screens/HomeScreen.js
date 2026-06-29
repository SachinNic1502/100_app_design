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

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWorkoutStore } from '../store/workoutStore';
import TextIcon from '../components/TextIcon';

const HomeScreen = ({ navigation }) => {
  const { totalWorkouts, currentStreak, totalExercises, personalRecords } = useWorkoutStore();
  
  const recentPRs = Object.entries(personalRecords).slice(0, 3);

  // Animation values
  const headerAnim = useRef(new Animated.Value(0)).current;
  const quickWorkoutsAnim = useRef(new Animated.Value(0)).current;
  const statsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Header animation
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Stats animation with delay
    Animated.timing(statsAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    // Quick workouts animation
    Animated.timing(quickWorkoutsAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const quickWorkouts = [
    { id: 1, name: 'Quick HIIT', duration: 20, type: 'hiit', icon: 'hiit' },
    { id: 2, name: 'Upper Body', duration: 45, type: 'strength', icon: 'strength' },
    { id: 3, name: 'Cardio Burn', duration: 30, type: 'cardio', icon: 'cardio' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]}>
          <Animated.View style={[
            {
              opacity: headerAnim,
              transform: [{ translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-50, 0]
              }) }],
              paddingTop: spacing.xl,
            }
          ]}>
            <View style={{ padding: spacing.xl, paddingBottom: 0 }}>
              <Text style={styles.greeting}>Ready to train?</Text>
              <Text style={styles.subGreeting}>Let's crush your fitness goals today</Text>
            </View>
            
            {/* Stats Row */}
            <Animated.View style={[
              styles.headerStats,
              {
                opacity: statsAnim,
                transform: [{ scale: statsAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1]
                }) }]
              }
            ]}>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>{totalWorkouts}</Text>
                <Text style={styles.headerStatLabel}>Workouts</Text>
              </View>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>{currentStreak}</Text>
                <Text style={styles.headerStatLabel}>Day Streak</Text>
              </View>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>{Object.keys(personalRecords).length}</Text>
                <Text style={styles.headerStatLabel}>PRs</Text>
              </View>
            </Animated.View>
          </Animated.View>
        </LinearGradient>

        {/* Quick Start */}
        <Animated.View style={[
          styles.section,
          {
            opacity: quickWorkoutsAnim,
            transform: [{ translateY: quickWorkoutsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Quick Start</Text>
          <Animated.View style={[
            styles.quickWorkouts,
            {
              transform: [{ scale: quickWorkoutsAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0.9, 1]
              }) }]
            }
          ]}>
            {quickWorkouts.map(workout => (
              <TouchableOpacity
                key={workout.id}
                style={styles.quickCard}
                onPress={() => navigation.navigate('ActiveWorkout', { workout })}
              >
                <TextIcon name={workout.icon} size={32} color={colors.primary} />
                <Text style={styles.quickName}>{workout.name}</Text>
                <Text style={styles.quickDuration}>{workout.duration} min</Text>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </Animated.View>

        {/* Personal Records */}
        {recentPRs.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent PRs 🏆</Text>
            <View style={styles.prCard}>
              {recentPRs.map(([exercise, weight], index) => (
                <View key={exercise} style={styles.prItem}>
                  <TextIcon name={icons.trophy} size={20} color={colors.warning} />
                  <View style={styles.prText}>
                    <Text style={styles.prExercise}>{exercise}</Text>
                    <Text style={styles.prWeight}>{weight} kg</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Start Workout Button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => navigation.navigate('Workouts')}
        >
          <TextIcon name={icons.add} size={24} color={colors.surface} />
          <Text style={styles.startButtonText}>Start New Workout</Text>
        </TouchableOpacity>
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
    padding: spacing.xl,
    paddingTop: spacing.xxl,
  },
  greeting: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
  },
  subGreeting: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  headerStat: {
    alignItems: 'center',
  },
  headerStatValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.surface,
  },
  headerStatLabel: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  quickWorkouts: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  quickCard: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadow,
    transform: [{ scale: 1 }],
  },
  quickName: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  quickDuration: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  prCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  prItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  prText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  prExercise: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  prWeight: {
    fontSize: fontSize.sm,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    margin: spacing.lg,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    gap: spacing.sm,
    ...layout.shadowLarge,
  },
  startButtonText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.surface,
  },
});

export default HomeScreen;
