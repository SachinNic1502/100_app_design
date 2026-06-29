import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LineChart } from 'react-native-chart-kit';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWorkoutStore } from '../store/workoutStore';
import TextIcon from '../components/TextIcon';

const ProgressScreen = () => {
  const screenWidth = Dimensions.get('window').width;
  const { 
    totalWorkouts, 
    totalExercises, 
    totalSets, 
    currentStreak, 
    longestStreak,
    personalRecords,
    getWeeklyStats 
  } = useWorkoutStore();

  const weeklyStats = getWeeklyStats();

  // Animation values
  const statsAnim = useRef(new Animated.Value(0)).current;
  const chartAnim = useRef(new Animated.Value(0)).current;
  const prAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Stats animation
    Animated.timing(statsAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Chart animation with delay
    Animated.timing(chartAnim, {
      toValue: 1,
      duration: 800,
      delay: 400,
      useNativeDriver: true,
    }).start();

    // PR animation with delay
    Animated.timing(prAnim, {
      toValue: 1,
      duration: 800,
      delay: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [3, 5, 4, 6, 2, 4, 5],
    }],
  };

  const chartConfig = {
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    color: (opacity = 1) => `rgba(249, 115, 22, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Your Progress</Text>
        </View>

        {/* Stats Cards */}
        <Animated.View style={[
          styles.statsGrid,
          {
            opacity: statsAnim,
            transform: [{ translateY: statsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <View style={styles.statCard}>
            <TextIcon name={icons.fire} size={24} color={colors.primary} />
            <Text style={styles.statValue}>{totalWorkouts}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <TextIcon name={icons.trendingUp} size={24} color={colors.success} />
            <Text style={styles.statValue}>{currentStreak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <TextIcon name={icons.trophy} size={24} color={colors.warning} />
            <Text style={styles.statValue}>{Object.keys(personalRecords).length}</Text>
            <Text style={styles.statLabel}>PRs</Text>
          </View>
          <View style={styles.statCard}>
            <TextIcon name={icons.medal} size={24} color={colors.secondary} />
            <Text style={styles.statValue}>{longestStreak}</Text>
            <Text style={styles.statLabel}>Best Streak</Text>
          </View>
        </Animated.View>

        {/* Weekly Activity Chart */}
        <Animated.View style={[
          styles.section,
          {
            opacity: chartAnim,
            transform: [{ translateY: chartAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Weekly Activity</Text>
          <View style={styles.chartCard}>
            <LineChart
              data={chartData}
              width={screenWidth - 48}
              height={180}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
              withInnerLines={false}
              withOuterLines={false}
              withVerticalLines={false}
              withHorizontalLines={false}
            />
          </View>
        </Animated.View>

        {/* This Week Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.summaryCard}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{weeklyStats.workouts}</Text>
              <Text style={styles.summaryLabel}>Workouts</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{weeklyStats.exercises}</Text>
              <Text style={styles.summaryLabel}>Exercises</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{weeklyStats.sets}</Text>
              <Text style={styles.summaryLabel}>Sets</Text>
            </View>
          </View>
        </View>

        {/* Personal Records */}
        {Object.keys(personalRecords).length > 0 && (
          <Animated.View style={[
            styles.section,
            {
              opacity: prAnim,
              transform: [{ translateY: prAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [30, 0]
              }) }]
            }
          ]}>
            <Text style={styles.sectionTitle}>Personal Records</Text>
            <View style={styles.prCard}>
              {Object.entries(personalRecords).slice(0, 5).map(([exercise, weight], index) => (
                <View key={exercise} style={styles.prItem}>
                  <View style={styles.prRank}>
                    <Text style={styles.prRankText}>#{index + 1}</Text>
                  </View>
                  <View style={styles.prInfo}>
                    <Text style={styles.prExercise}>{exercise}</Text>
                    <Text style={styles.prWeight}>{weight} kg</Text>
                  </View>
                  <TextIcon name={icons.trophy} size={20} color={colors.warning} />
                </View>
              ))}
            </View>
          </Animated.View>
        )}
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
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.lg,
    gap: spacing.md,
  },
  statCard: {
    width: '47%',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
    transform: [{ scale: 1 }],
  },
  statValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  section: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  chartCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    ...layout.shadow,
  },
  chart: {
    borderRadius: dimensions.borderRadius,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.primary,
  },
  summaryLabel: {
    fontSize: fontSize.sm,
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
  prRank: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  prRankText: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.primary,
  },
  prInfo: {
    flex: 1,
    marginLeft: spacing.md,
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
});

export default ProgressScreen;
