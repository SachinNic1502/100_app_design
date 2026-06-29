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
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useYogaStore } from '../store/yogaStore';
import TextIcon from '../components/TextIcon';

const screenWidth = Dimensions.get('window').width - 32;

const ProgressScreen = () => {
  const { 
    sessionHistory, 
    totalSessions, 
    totalTime, 
    currentStreak, 
    longestStreak,
    weeklyGoal,
    getWeeklyStats,
  } = useYogaStore();
  
  const weekStats = getWeeklyStats();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  // Prepare chart data
  const getWeeklyChartData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const today = new Date().getDay();
    const dayIndex = today === 0 ? 6 : today - 1;
    
    const data = new Array(7).fill(0);
    const last7Days = sessionHistory.filter(h => {
      const date = new Date(h.completedAt);
      const daysDiff = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
      return daysDiff < 7;
    });
    
    last7Days.forEach(entry => {
      const date = new Date(entry.completedAt);
      const dayOfWeek = date.getDay() === 0 ? 6 : date.getDay() - 1;
      data[dayOfWeek]++;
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
    const last30Days = sessionHistory.filter(h => {
      const date = new Date(h.completedAt);
      const daysDiff = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
      return daysDiff < 30;
    });
    
    const dailyTotals = {};
    last30Days.forEach(entry => {
      const date = new Date(entry.completedAt).getDate();
      dailyTotals[date] = (dailyTotals[date] || 0) + 1;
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
  
  const getSessionDistribution = () => {
    const sessionTypes = {};
    sessionHistory.forEach(session => {
      sessionTypes[session.name] = (sessionTypes[session.name] || 0) + 1;
    });
    
    return Object.entries(sessionTypes).map(([name, count]) => ({
      name,
      population: count,
      color: colors.primary,
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    }));
  };
  
  const weeklyChartData = getWeeklyChartData();
  const monthlyChartData = getMonthlyData();
  const sessionDistribution = getSessionDistribution();
  
  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: () => colors.primary,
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
  
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };
  
  const getStreakEmoji = (streak) => {
    if (streak >= 30) return '🔥🔥🔥';
    if (streak >= 14) return '🔥🔥';
    if (streak >= 7) return '🔥';
    return '💪';
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Progress</Text>
            <Text style={styles.subtitle}>Your yoga journey</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Lifetime Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Lifetime Achievements</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <TextIcon name={icons.calendar} size={28} color={colors.primary} />
                <Text style={styles.statValue}>{totalSessions}</Text>
                <Text style={styles.statLabel}>Total Sessions</Text>
              </View>
              <View style={styles.statCard}>
                <TextIcon name={icons.duration} size={28} color={colors.secondary} />
                <Text style={styles.statValue}>{formatTime(totalTime)}</Text>
                <Text style={styles.statLabel}>Total Time</Text>
              </View>
              <View style={styles.statCard}>
                <TextIcon name={icons.fire} size={28} color={colors.warning} />
                <Text style={styles.statValue}>
                  {currentStreak} {getStreakEmoji(currentStreak)}
                </Text>
                <Text style={styles.statLabel}>Current Streak</Text>
              </View>
              <View style={styles.statCard}>
                <TextIcon name={icons.trophy} size={28} color={colors.gold} />
                <Text style={styles.statValue}>{longestStreak}</Text>
                <Text style={styles.statLabel}>Best Streak</Text>
              </View>
            </View>
          </View>
          
          {/* Weekly Chart */}
          <View style={styles.chartSection}>
            <Text style={styles.sectionTitle}>This Week</Text>
            <View style={styles.chartCard}>
              <View style={styles.chartHeader}>
                <Text style={styles.chartTitle}>Sessions per day</Text>
                <Text style={styles.chartSubtitle}>{weekStats.sessions} sessions</Text>
              </View>
              {sessionHistory.length > 0 ? (
                <BarChart
                  data={weeklyChartData}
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
                  <Text style={styles.weekStatValue}>{weekStats.sessions}</Text>
                  <Text style={styles.weekStatLabel}>Sessions</Text>
                </View>
                <View style={styles.weekStat}>
                  <Text style={styles.weekStatValue}>{formatTime(weekStats.totalTime)}</Text>
                  <Text style={styles.weekStatLabel}>Duration</Text>
                </View>
                <View style={styles.weekStat}>
                  <Text style={styles.weekStatValue}>{weekStats.days}</Text>
                  <Text style={styles.weekStatLabel}>Active Days</Text>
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
                <Text style={styles.chartSubtitle}>Daily session count</Text>
              </View>
              {sessionHistory.length > 0 ? (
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
          
          {/* Session Distribution */}
          {sessionDistribution.length > 0 && (
            <View style={styles.chartSection}>
              <Text style={styles.sectionTitle}>Session Distribution</Text>
              <View style={styles.chartCard}>
                <PieChart
                  data={sessionDistribution}
                  width={screenWidth}
                  height={200}
                  chartConfig={chartConfig}
                  accessor="population"
                  backgroundColor="transparent"
                  paddingLeft="15"
                  style={styles.chart}
                />
              </View>
            </View>
          )}
          
          {/* Recent Activity */}
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            {sessionHistory.length === 0 ? (
              <View style={styles.emptyCard}>
                <TextIcon name={icons.meditation} size={32} color={colors.textMuted} />
                <Text style={styles.emptyText}>No sessions yet</Text>
                <Text style={styles.emptySubtext}>Start your yoga journey to see progress here!</Text>
              </View>
            ) : (
              sessionHistory.slice().reverse().slice(0, 5).map((session) => (
                <View key={session.id} style={styles.historyItem}>
                  <View style={styles.historyIcon}>
                    <TextIcon name={icons.meditation} size={20} color={colors.primary} />
                  </View>
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyName}>{session.name}</Text>
                    <Text style={styles.historyDetails}>
                      {formatTime(session.actualDuration)} • {session.duration} min planned
                    </Text>
                  </View>
                  <Text style={styles.historyTime}>
                    {new Date(session.completedAt).toLocaleDateString()}
                  </Text>
                </View>
              ))
            )}
          </View>
          
          {/* Motivational Message */}
          <View style={styles.motivationSection}>
            <View style={styles.motivationCard}>
              <TextIcon name={icons.lotus} size={32} color={colors.primary} />
              <Text style={styles.motivationText}>
                {currentStreak >= 7 
                  ? "Amazing consistency! You're building a life-changing habit. 🌟"
                  : currentStreak >= 3
                  ? "Great start! Keep the momentum going. 💪"
                  : "Every session counts. You've got this! 🧘"}
              </Text>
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
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statsSection: {
    marginBottom: spacing.xl,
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
  historyName: {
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
  motivationSection: {
    marginBottom: spacing.xl,
  },
  motivationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    gap: spacing.md,
  },
  motivationText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.primaryDark,
    fontWeight: '500',
    lineHeight: 22,
  },
});

export default ProgressScreen;
