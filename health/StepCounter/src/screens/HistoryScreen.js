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
import { LineChart, BarChart } from 'react-native-chart-kit';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useStepStore } from '../store/stepStore';
import TextIcon from '../components/TextIcon';

const screenWidth = Dimensions.get('window').width - 32;

const HistoryScreen = () => {
  const { stepHistory, getWeekStats, totalSteps, currentStreak, longestStreak } = useStepStore();
  const weekStats = getWeekStats();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  // Prepare chart data
  const getWeekChartData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const today = new Date().getDay();
    const dayIndex = today === 0 ? 6 : today - 1;
    
    const data = new Array(7).fill(0);
    const last7Days = stepHistory.filter(h => {
      const date = new Date(h.timestamp);
      const daysDiff = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
      return daysDiff < 7;
    });
    
    last7Days.forEach(entry => {
      const date = new Date(entry.timestamp);
      const dayOfWeek = date.getDay() === 0 ? 6 : date.getDay() - 1;
      data[dayOfWeek] += entry.steps;
    });
    
    // Reorder to start from Monday
    const orderedData = [];
    const orderedLabels = [];
    for (let i = 0; i < 7; i++) {
      orderedData.push(data[(dayIndex + i + 1) % 7]);
      orderedLabels.push(days[(dayIndex + i + 1) % 7]);
    }
    
    return {
      labels: orderedLabels,
      datasets: [{
        data: orderedData,
        color: () => colors.primary,
      }],
    };
  };
  
  const getMonthlyData = () => {
    const last30Days = stepHistory.filter(h => {
      const date = new Date(h.timestamp);
      const daysDiff = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
      return daysDiff < 30;
    });
    
    const dailyTotals = {};
    last30Days.forEach(entry => {
      const date = new Date(entry.timestamp).getDate();
      dailyTotals[date] = (dailyTotals[date] || 0) + entry.steps;
    });
    
    const data = [];
    const labels = [];
    for (let i = 1; i <= 30; i++) {
      data.push(dailyTotals[i] || 0);
      if (i % 5 === 1) labels.push(i.toString());
      else labels.push('');
    }
    
    return {
      labels,
      datasets: [{
        data,
        color: () => colors.secondary,
      }],
    };
  };
  
  const weekChartData = getWeekChartData();
  const monthlyChartData = getMonthlyData();
  
  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
    labelColor: () => colors.textSecondary,
    style: {
      borderRadius: dimensions.borderRadius,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: colors.surface,
    },
  };
  
  const formatDistance = (meters) => {
    if (meters >= 1000) {
      return `${(meters / 1000).toFixed(1)}km`;
    }
    return `${Math.round(meters)}m`;
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>History</Text>
            <Text style={styles.subtitle}>Your walking journey</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Lifetime Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Lifetime Stats</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <TextIcon name={icons.steps} size={28} color={colors.primary} />
                <Text style={styles.statValue}>{totalSteps.toLocaleString()}</Text>
                <Text style={styles.statLabel}>Total Steps</Text>
              </View>
              <View style={styles.statCard}>
                <TextIcon name={icons.fire} size={28} color={colors.warning} />
                <Text style={styles.statValue}>{currentStreak}</Text>
                <Text style={styles.statLabel}>Current Streak</Text>
              </View>
              <View style={styles.statCard}>
                <TextIcon name={icons.trophy} size={28} color={colors.gold} />
                <Text style={styles.statValue}>{longestStreak}</Text>
                <Text style={styles.statLabel}>Best Streak</Text>
              </View>
              <View style={styles.statCard}>
                <TextIcon name={icons.calendar} size={28} color={colors.info} />
                <Text style={styles.statValue}>{stepHistory.length}</Text>
                <Text style={styles.statLabel}>Active Days</Text>
              </View>
            </View>
          </View>
          
          {/* Weekly Chart */}
          <View style={styles.chartSection}>
            <Text style={styles.sectionTitle}>This Week</Text>
            <View style={styles.chartCard}>
              <View style={styles.chartHeader}>
                <Text style={styles.chartTitle}>Steps per day</Text>
                <Text style={styles.chartSubtitle}>{weekStats.steps.toLocaleString()} total</Text>
              </View>
              {stepHistory.length > 0 ? (
                <BarChart
                  data={weekChartData}
                  width={screenWidth}
                  height={200}
                  chartConfig={chartConfig}
                  style={styles.chart}
                />
              ) : (
                <View style={styles.noData}>
                  <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                  <Text style={styles.noDataText}>No data yet</Text>
                </View>
              )}
              <View style={styles.weekStats}>
                <View style={styles.weekStat}>
                  <Text style={styles.weekStatValue}>{weekStats.steps.toLocaleString()}</Text>
                  <Text style={styles.weekStatLabel}>Total Steps</Text>
                </View>
                <View style={styles.weekStat}>
                  <Text style={styles.weekStatValue}>{formatDistance(weekStats.distance)}</Text>
                  <Text style={styles.weekStatLabel}>Distance</Text>
                </View>
                <View style={styles.weekStat}>
                  <Text style={styles.weekStatValue}>{weekStats.calories}</Text>
                  <Text style={styles.weekStatLabel}>Calories</Text>
                </View>
              </View>
            </View>
          </View>
          
          {/* Monthly Trend */}
          <View style={styles.chartSection}>
            <Text style={styles.sectionTitle}>Monthly Trend</Text>
            <View style={styles.chartCard}>
              <View style={styles.chartHeader}>
                <Text style={styles.chartTitle}>Last 30 days</Text>
                <Text style={styles.chartSubtitle}>Daily step count</Text>
              </View>
              {stepHistory.length > 0 ? (
                <LineChart
                  data={monthlyChartData}
                  width={screenWidth}
                  height={200}
                  chartConfig={{
                    ...chartConfig,
                    color: () => colors.secondary,
                  }}
                  bezier
                  style={styles.chart}
                />
              ) : (
                <View style={styles.noData}>
                  <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                  <Text style={styles.noDataText}>No data yet</Text>
                </View>
              )}
            </View>
          </View>
          
          {/* Recent Activities */}
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Recent Activities</Text>
            {stepHistory.length === 0 ? (
              <View style={styles.emptyCard}>
                <TextIcon name={icons.walking} size={32} color={colors.textMuted} />
                <Text style={styles.emptyText}>No activities yet</Text>
                <Text style={styles.emptySubtext}>Start tracking to see your history here!</Text>
              </View>
            ) : (
              stepHistory.slice().reverse().slice(0, 10).map((entry) => (
                <View key={entry.id} style={styles.historyItem}>
                  <View style={styles.historyIcon}>
                    <TextIcon name={icons.walking} size={20} color={colors.primary} />
                  </View>
                  <View style={styles.historyInfo}>
                    <Text style={styles.historySteps}>{entry.steps.toLocaleString()} steps</Text>
                    <Text style={styles.historyDetails}>
                      {formatDistance(entry.distance)} • {entry.calories} cal
                    </Text>
                  </View>
                  <Text style={styles.historyTime}>
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </Text>
                </View>
              ))
            )}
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
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  statsSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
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
  chartSection: {
    marginBottom: spacing.xl,
  },
  chartCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  chartTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  chartSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  chart: {
    borderRadius: dimensions.borderRadius,
  },
  noData: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  noDataText: {
    fontSize: fontSize.base,
    color: colors.textMuted,
  },
  weekStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  weekStat: {
    alignItems: 'center',
  },
  weekStatValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  weekStatLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  historySection: {
    marginBottom: spacing.xl,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  historyInfo: {
    flex: 1,
  },
  historySteps: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  historyDetails: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  historyTime: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
});

export default HistoryScreen;
