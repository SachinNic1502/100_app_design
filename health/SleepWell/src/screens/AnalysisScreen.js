import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Animated,
} from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useSleepStore } from '../store/sleepStore';
import TextIcon from '../components/TextIcon';

const screenWidth = Dimensions.get('window').width;

const AnalysisScreen = () => {
  const { 
    sessions, 
    getWeeklyStats, 
    getMonthlyTrends,
    getAverageSleepDuration,
    getSleepQualityAverage,
  } = useSleepStore();

  const weeklyStats = getWeeklyStats();
  const monthlyTrends = getMonthlyTrends();
  const avgDuration = getAverageSleepDuration();
  const avgQuality = getSleepQualityAverage();

  // Animation values
  const overviewAnim = useRef(new Animated.Value(0)).current;
  const weeklyAnim = useRef(new Animated.Value(0)).current;
  const trendsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Overview animation
    Animated.timing(overviewAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Weekly animation with delay
    Animated.timing(weeklyAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    // Trends animation with delay
    Animated.timing(trendsAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [7.5, 8.2, 6.8, 7.1, 8.5, 9.2, 8.0],
    }],
  };

  const qualityData = {
    labels: monthlyTrends.map(t => t.week),
    datasets: [{
      data: monthlyTrends.map(t => t.avgQuality),
    }],
  };

  const durationData = {
    labels: monthlyTrends.map(t => t.week),
    datasets: [{
      data: monthlyTrends.map(t => t.avgDuration),
    }],
  };

  const chartConfig = {
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 1,
    color: (opacity = 1) => colors.primary,
    labelColor: (opacity = 1) => colors.textSecondary,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: colors.primary,
    },
  };

  const getQualityColor = (quality) => {
    const qualityMap = {
      excellent: colors.success,
      good: colors.primary,
      fair: colors.warning,
      poor: colors.error,
      veryPoor: colors.error,
    };
    return qualityMap[quality] || colors.textSecondary;
  };

  const formatHours = (hours) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Overview Stats */}
        <Animated.View style={[
          styles.section,
          {
            opacity: overviewAnim,
            transform: [{ translateY: overviewAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Sleep Overview</Text>
          <View style={styles.overviewGrid}>
            <View style={styles.overviewCard}>
              <TextIcon name={icons.clock} size={24} color={colors.primary} />
              <Text style={styles.overviewValue}>{formatHours(avgDuration)}</Text>
              <Text style={styles.overviewLabel}>Avg Duration</Text>
            </View>
            <View style={styles.overviewCard}>
              <TextIcon name={icons.star} size={24} color={colors.primary} />
              <Text style={styles.overviewValue}>{avgQuality.toFixed(1)}/5</Text>
              <Text style={styles.overviewLabel}>Avg Quality</Text>
            </View>
            <View style={styles.overviewCard}>
              <TextIcon name={icons.calendar} size={24} color={colors.primary} />
              <Text style={styles.overviewValue}>{weeklyStats.nights}</Text>
              <Text style={styles.overviewLabel}>This Week</Text>
            </View>
            <View style={styles.overviewCard}>
              <TextIcon name={icons.trend} size={24} color={colors.primary} />
              <Text style={styles.overviewValue}>{formatHours(weeklyStats.totalSleep)}</Text>
              <Text style={styles.overviewLabel}>Weekly Total</Text>
            </View>
          </View>
        </Animated.View>

        {/* Weekly Pattern */}
        <Animated.View style={[
          styles.section,
          {
            opacity: weeklyAnim,
            transform: [{ translateY: weeklyAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Weekly Pattern</Text>
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Sleep Duration (hours)</Text>
            <LineChart
              data={weeklyData}
              width={screenWidth - 48}
              height={200}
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

        {/* Monthly Trends */}
        <Animated.View style={[
          styles.section,
          {
            opacity: trendsAnim,
            transform: [{ translateY: trendsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Monthly Trends</Text>
          
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Sleep Quality Trend</Text>
            <BarChart
              data={qualityData}
              width={screenWidth - 48}
              height={180}
              chartConfig={{
                ...chartConfig,
                color: (opacity = 1) => colors.secondary,
              }}
              style={styles.chart}
              showValuesOnTopOfBars={true}
            />
          </View>

          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Duration Trend (hours)</Text>
            <LineChart
              data={durationData}
              width={screenWidth - 48}
              height={180}
              chartConfig={chartConfig}
              style={styles.chart}
              withInnerLines={false}
              withOuterLines={false}
              withVerticalLines={false}
              withHorizontalLines={false}
            />
          </View>
        </Animated.View>

        {/* Recent Sessions */}
        <Animated.View style={[
          styles.section,
          {
            opacity: trendsAnim,
            transform: [{ translateY: trendsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Recent Sleep Sessions</Text>
          <View style={styles.sessionsCard}>
            {sessions.slice(0, 5).map((session, index) => (
              <View key={session.id} style={styles.sessionItem}>
                <View style={styles.sessionDate}>
                  <Text style={styles.sessionDay}>
                    {new Date(session.startTime).toLocaleDateString('en-US', { weekday: 'short' })}
                  </Text>
                  <Text style={styles.sessionDateText}>
                    {new Date(session.startTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </Text>
                </View>
                <View style={styles.sessionInfo}>
                  <Text style={styles.sessionDuration}>{formatHours(session.duration)}</Text>
                  <View style={styles.sessionQuality}>
                    <TextIcon name={icons[session.quality]} size={16} color={getQualityColor(session.quality)} />
                    <Text style={[styles.sessionQualityText, { color: getQualityColor(session.quality) }]}>
                      {session.quality}
                    </Text>
                  </View>
                </View>
                <View style={styles.sessionStages}>
                  <View style={styles.stage}>
                    <Text style={styles.stageValue}>{session.stages.deep}m</Text>
                    <Text style={styles.stageLabel}>Deep</Text>
                  </View>
                  <View style={styles.stage}>
                    <Text style={styles.stageValue}>{session.stages.rem}m</Text>
                    <Text style={styles.stageLabel}>REM</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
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
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  overviewCard: {
    width: '47%',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  overviewValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  overviewLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  chartCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  chartTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  chart: {
    marginVertical: spacing.md,
    borderRadius: dimensions.borderRadius,
  },
  sessionsCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  sessionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  sessionDate: {
    width: 60,
    alignItems: 'center',
  },
  sessionDay: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  sessionDateText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  sessionInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  sessionDuration: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  sessionQuality: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  sessionQualityText: {
    fontSize: fontSize.sm,
    marginLeft: spacing.xs,
  },
  sessionStages: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stage: {
    alignItems: 'center',
  },
  stageValue: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  stageLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});

export default AnalysisScreen;
