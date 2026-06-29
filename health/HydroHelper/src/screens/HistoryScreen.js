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
import { BarChart } from 'react-native-chart-kit';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWaterStore } from '../store/waterStore';
import TextIcon from '../components/TextIcon';

const screenWidth = 350;

const HistoryScreen = () => {
  const { history, dailyGoal, getWeeklyData, todayIntake } = useWaterStore();
  const weeklyData = getWeeklyData();
  
  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    Animated.timing(contentAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const chartData = {
    labels: weeklyData.map(d => d.day),
    datasets: [{
      data: weeklyData.map(d => d.intake),
      color: () => colors.primary,
    }],
  };

  const chartConfig = {
    backgroundGradientFrom: colors.background,
    backgroundGradientTo: colors.background,
    color: () => colors.primary,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
    decimalPlaces: 0,
    labelColor: () => colors.textSecondary,
    propsForLabels: {
      fontSize: fontSize.xs,
    },
  };

  const getStats = () => {
    const entries = Object.values(history);
    if (entries.length === 0) return { avg: 0, total: 0, best: 0, days: 0 };
    
    const total = entries.reduce((sum, day) => sum + day.intake, 0);
    const avg = Math.round(total / entries.length);
    const best = Math.max(...entries.map(day => day.intake));
    const days = entries.filter(day => day.goalMet).length;
    
    return { avg, total, best, days };
  };

  const stats = getStats();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[
            styles.headerContent,
            {
              opacity: headerAnim,
              transform: [{ translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-30, 0]
              }) }]
            }
          ]}>
            <Text style={styles.title}>Hydration History</Text>
            <Text style={styles.subtitle}>Track your water intake over time</Text>
          </Animated.View>
        </LinearGradient>

        {/* Stats Overview */}
        <Animated.View style={[
          styles.statsSection,
          {
            opacity: contentAnim,
            transform: [{ scale: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.9, 1]
            }) }]
          }
        ]}>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <TextIcon name={icons.chart} size={24} color={colors.primary} />
              <Text style={styles.statValue}>{stats.avg}ml</Text>
              <Text style={styles.statLabel}>Daily Average</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.trophy} size={24} color={colors.success} />
              <Text style={styles.statValue}>{stats.best}ml</Text>
              <Text style={styles.statLabel}>Best Day</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.star} size={24} color={colors.warning} />
              <Text style={styles.statValue}>{stats.days}</Text>
              <Text style={styles.statLabel}>Goals Met</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.water} size={24} color={colors.info} />
              <Text style={styles.statValue}>{stats.total}ml</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
          </View>
        </Animated.View>

        {/* Weekly Chart */}
        <Animated.View style={[
          styles.chartSection,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.chartContainer}>
            <BarChart
              data={chartData}
              width={screenWidth}
              height={200}
              chartConfig={chartConfig}
              style={styles.chart}
              showValuesOnTopOfBars
              fromZero
              yAxisLabel=""
              yAxisSuffix="ml"
            />
          </View>
          
          {/* Goal line indicator */}
          <View style={styles.goalIndicator}>
            <Text style={styles.goalIndicatorText}>Goal: {dailyGoal}ml</Text>
          </View>
        </Animated.View>

        {/* Week Summary */}
        <Animated.View style={[
          styles.weekSection,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Daily Breakdown</Text>
          {weeklyData.map((day, index) => (
            <View key={day.date} style={styles.dayRow}>
              <View style={styles.dayInfo}>
                <Text style={styles.dayName}>{day.day}</Text>
                <Text style={styles.dayDate}>{day.date}</Text>
              </View>
              
              <View style={styles.dayProgress}>
                <View style={styles.progressBarContainer}>
                  <View style={[
                    styles.progressBar,
                    { width: `${Math.min((day.intake / dailyGoal) * 100, 100)}%` },
                    day.goalMet && styles.progressBarComplete
                  ]} />
                </View>
                <Text style={styles.dayAmount}>{day.intake}ml</Text>
              </View>
              
              {day.goalMet && (
                <TextIcon name={icons.check} size={16} color={colors.success} />
              )}
            </View>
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
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContent: {
    padding: spacing.lg,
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
  statsSection: {
    padding: spacing.lg,
    marginTop: -20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    minWidth: 100,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...layout.shadow,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  chartSection: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  chartContainer: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...layout.shadow,
  },
  chart: {
    borderRadius: dimensions.borderRadius,
  },
  goalIndicator: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  goalIndicatorText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  weekSection: {
    padding: spacing.lg,
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  dayInfo: {
    width: 80,
  },
  dayName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  dayDate: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  dayProgress: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.md,
  },
  progressBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.progressMid,
    borderRadius: 4,
  },
  progressBarComplete: {
    backgroundColor: colors.progressHigh,
  },
  dayAmount: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    minWidth: 50,
  },
});

export default HistoryScreen;
