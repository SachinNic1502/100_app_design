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
import { LineChart, PieChart } from 'react-native-chart-kit';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMoodStore, MOODS } from '../store/moodStore';
import TextIcon from '../components/TextIcon';

const screenWidth = Dimensions.get('window').width - 64;

const AnalyticsScreen = () => {
  const { moodHistory, getWeeklyStats, getMonthlyStats, currentStreak, longestStreak } = useMoodStore();
  const weeklyStats = getWeeklyStats();
  const monthlyStats = getMonthlyStats();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  // Prepare mood distribution data
  const getMoodDistribution = () => {
    const distribution = {};
    Object.keys(MOODS).forEach(key => distribution[key] = 0);
    
    moodHistory.forEach(entry => {
      distribution[entry.mood]++;
    });
    
    return Object.entries(distribution)
      .filter(([_, count]) => count > 0)
      .map(([mood, count]) => ({
        name: MOODS[mood].label,
        population: count,
        color: MOODS[mood].color,
        legendFontColor: colors.textSecondary,
        legendFontSize: 12,
      }));
  };
  
  // Prepare weekly trend data
  const getWeeklyTrend = () => {
    const last7Days = moodHistory.slice(-7);
    return {
      labels: last7Days.map((_, i) => `D${i + 1}`),
      datasets: [{
        data: last7Days.map(h => MOODS[h.mood].value),
        color: () => colors.primary,
      }],
    };
  };
  
  const moodDistribution = getMoodDistribution();
  const weeklyTrend = getWeeklyTrend();
  
  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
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
  
  const getTrendIcon = () => {
    switch (monthlyStats.trend) {
      case 'improving': return icons.trend + ' 📈';
      case 'declining': return icons.trend + ' 📉';
      default: return icons.chart + ' ➡️';
    }
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Analytics</Text>
            <Text style={styles.subtitle}>Your mood patterns</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Stats Overview */}
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <TextIcon name={icons.fire} size={28} color={colors.secondary} />
              <Text style={styles.statValue}>{currentStreak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.trophy} size={28} color={colors.moodAmazing} />
              <Text style={styles.statValue}>{longestStreak}</Text>
              <Text style={styles.statLabel}>Best Streak</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.calendar} size={28} color={colors.info} />
              <Text style={styles.statValue}>{moodHistory.length}</Text>
              <Text style={styles.statLabel}>Total Entries</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.chart} size={28} color={colors.moodGood} />
              <Text style={styles.statValue}>{weeklyStats.avg}</Text>
              <Text style={styles.statLabel}>Week Avg</Text>
            </View>
          </View>
          
          {/* Weekly Trend */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Weekly Mood Trend</Text>
            <View style={styles.chartCard}>
              {moodHistory.length >= 2 ? (
                <LineChart
                  data={weeklyTrend}
                  width={screenWidth}
                  height={180}
                  chartConfig={chartConfig}
                  bezier
                  style={styles.chart}
                />
              ) : (
                <View style={styles.noData}>
                  <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                  <Text style={styles.noDataText}>Need more data for trend</Text>
                </View>
              )}
            </View>
          </View>
          
          {/* Mood Distribution */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Mood Distribution</Text>
            <View style={styles.chartCard}>
              {moodDistribution.length > 0 ? (
                <PieChart
                  data={moodDistribution}
                  width={screenWidth}
                  height={180}
                  chartConfig={chartConfig}
                  accessor="population"
                  backgroundColor="transparent"
                  paddingLeft="15"
                  style={styles.chart}
                />
              ) : (
                <View style={styles.noData}>
                  <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                  <Text style={styles.noDataText}>No mood data yet</Text>
                </View>
              )}
            </View>
          </View>
          
          {/* Monthly Trend */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Monthly Overview</Text>
            <View style={styles.trendCard}>
              <View style={styles.trendHeader}>
                <Text style={styles.trendIcon}>{getTrendIcon()}</Text>
                <View>
                  <Text style={styles.trendTitle}>
                    Trend: {monthlyStats.trend.charAt(0).toUpperCase() + monthlyStats.trend.slice(1)}
                  </Text>
                  <Text style={styles.trendSubtitle}>
                    {monthlyStats.entries} entries this month
                  </Text>
                </View>
              </View>
              <View style={styles.trendBar}>
                <View style={[styles.trendFill, { width: `${(monthlyStats.avg / 5) * 100}%` }]} />
              </View>
              <Text style={styles.trendValue}>
                Monthly Average: {monthlyStats.avg} / 5
              </Text>
            </View>
          </View>
          
          {/* Mood Insights */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Insights</Text>
            <View style={styles.insightCard}>
              <TextIcon name={icons.lightbulb} size={24} color={colors.warning} />
              <Text style={styles.insightText}>
                {weeklyStats.mostCommon 
                  ? `You've been feeling "${MOODS[weeklyStats.mostCommon]?.label}" most often this week.`
                  : 'Start logging your mood daily to see personalized insights.'}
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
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
    fontSize: fontSize.xxl,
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
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  chartCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    ...layout.shadow,
  },
  chart: {
    borderRadius: dimensions.borderRadius,
  },
  noData: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  noDataText: {
    fontSize: fontSize.base,
    color: colors.textMuted,
  },
  trendCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  trendHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  trendIcon: {
    fontSize: 28,
  },
  trendTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  trendSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  trendBar: {
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
    marginBottom: spacing.sm,
  },
  trendFill: {
    height: 8,
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  trendValue: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.warning + '15',
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    gap: spacing.sm,
  },
  insightText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});

export default AnalyticsScreen;
