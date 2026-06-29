import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { LineChart, PieChart } from 'react-native-chart-kit';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useEyeStore } from '../store/eyeStore';

const { width } = Dimensions.get('window');

const StatsScreen = () => {
  const {
    eyeHealth,
    getTodayBreaks,
    getWeeklyStats,
    breakHistory,
    exerciseHistory,
  } = useEyeStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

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

  const todayBreaks = getTodayBreaks();
  const weeklyStats = getWeeklyStats();

  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(14, 165, 233, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
    style: {
      borderRadius: dimensions.borderRadius,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: colors.primary,
    },
  };

  // Generate last 7 days data
  const generateWeeklyData = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const labels = [];
    const data = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      labels.push(days[date.getDay()]);
      
      const dayBreaks = breakHistory.filter(b => 
        new Date(b.timestamp).toDateString() === date.toDateString()
      ).length;
      data.push(dayBreaks);
    }
    
    return { labels, data };
  };

  const weeklyData = generateWeeklyData();

  // Exercise distribution
  const exerciseDistribution = [
    {
      name: '20-20-20',
      population: exerciseHistory.filter(e => e.exerciseId === '1').length || 2,
      color: colors.primary,
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
    {
      name: 'Eye Rolling',
      population: exerciseHistory.filter(e => e.exerciseId === '2').length || 1,
      color: colors.eyeHealthy,
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
    {
      name: 'Blink Rapidly',
      population: exerciseHistory.filter(e => e.exerciseId === '3').length || 3,
      color: colors.warning,
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
    {
      name: 'Focus Shift',
      population: exerciseHistory.filter(e => e.exerciseId === '4').length || 1,
      color: colors.info,
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
    {
      name: 'Palming',
      population: exerciseHistory.filter(e => e.exerciseId === '5').length || 1,
      color: colors.error,
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.stats}</Text>
            <Text style={styles.headerTitle}>Your Statistics</Text>
            <Text style={styles.headerSubtitle}>Track your eye health progress</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Today's Stats */}
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>{icons.today} Today's Activity</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{todayBreaks}</Text>
                <Text style={styles.statLabel}>Breaks</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{weeklyStats.exercises}</Text>
                <Text style={styles.statLabel}>Exercises</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{eyeHealth.streakDays}</Text>
                <Text style={styles.statLabel}>Day Streak</Text>
              </View>
            </View>
          </View>

          {/* Weekly Breaks Chart */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>{icons.chart} Weekly Breaks</Text>
            <LineChart
              data={{
                labels: weeklyData.labels,
                datasets: [{
                  data: weeklyData.data,
                }],
              }}
              width={width - spacing.lg * 4}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>

          {/* Exercise Distribution */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>{icons.statistics} Exercise Distribution</Text>
            <PieChart
              data={exerciseDistribution}
              width={width - spacing.lg * 4}
              height={200}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </View>

          {/* Weekly Summary */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>{icons.trend} Weekly Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Breaks</Text>
              <Text style={styles.summaryValue}>{weeklyStats.breaks}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Exercises</Text>
              <Text style={styles.summaryValue}>{weeklyStats.exercises}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Average Breaks/Day</Text>
              <Text style={styles.summaryValue}>
                {(weeklyStats.breaks / 7).toFixed(1)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Current Streak</Text>
              <Text style={[styles.summaryValue, { color: colors.primary }]}>
                {eyeHealth.streakDays} days
              </Text>
            </View>
          </View>

          {/* Achievement */}
          {eyeHealth.streakDays >= 7 && (
            <View style={styles.achievementCard}>
              <Text style={styles.achievementIcon}>🏆</Text>
              <Text style={styles.achievementTitle}>7-Day Streak!</Text>
              <Text style={styles.achievementText}>
                You've been taking care of your eyes for a week straight. Keep it up!
              </Text>
            </View>
          )}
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
    marginTop: -20,
  },
  statsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  statsTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },
  chartCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  chartTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  chart: {
    borderRadius: dimensions.borderRadius,
    marginVertical: spacing.md,
  },
  summaryCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  summaryTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  summaryLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  achievementCard: {
    backgroundColor: colors.primary + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  achievementIcon: {
    fontSize: 48,
    marginBottom: spacing.sm,
  },
  achievementTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  achievementText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default StatsScreen;
