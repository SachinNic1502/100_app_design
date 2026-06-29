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
import { useCycleStore } from '../store/cycleStore';

const { width } = Dimensions.get('window');

const InsightsScreen = () => {
  const {
    getCycleStatistics,
    getSymptomsByCategory,
    getMoodPatterns,
    getPeriodPrediction,
    periods,
  } = useCycleStore();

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

  const stats = getCycleStatistics();
  const symptomsByCategory = getSymptomsByCategory();
  const moodPatterns = getMoodPatterns();
  const predictions = getPeriodPrediction(3);

  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(236, 72, 153, ${opacity})`,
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

  const cycleData = periods.length > 1 ? {
    labels: periods.slice(0, 6).map((_, i) => `Cycle ${periods.length - i}`).reverse(),
    datasets: [{
      data: periods.slice(0, 6).map((p, i, arr) => {
        if (i === arr.length - 1) return 28;
        const current = new Date(p.date);
        const next = new Date(arr[i + 1].date);
        return Math.round((next - current) / (1000 * 60 * 60 * 24));
      }).reverse(),
    }],
  } : null;

  const symptomData = Object.keys(symptomsByCategory).length > 0 ? {
    labels: Object.keys(symptomsByCategory).slice(0, 5),
    data: Object.values(symptomsByCategory).slice(0, 5).map(s => s.length),
  } : null;

  const moodChartData = Object.keys(moodPatterns).length > 0 ?
    Object.entries(moodPatterns).map(([mood, count]) => ({
      name: mood,
      population: count,
      color: getMoodColor(mood),
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    })) : null;

  function getMoodColor(mood) {
    const colors = ['#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EF4444'];
    return colors[Object.keys(moodPatterns).indexOf(mood) % colors.length];
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.insights}</Text>
            <Text style={styles.headerTitle}>Cycle Insights</Text>
            <Text style={styles.headerSubtitle}>Understanding your patterns</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Statistics Cards */}
          {stats && (
            <View style={styles.statsSection}>
              <Text style={styles.sectionTitle}>Your Cycle Statistics</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{stats.averageCycleLength}</Text>
                  <Text style={styles.statLabel}>Avg Cycle</Text>
                  <Text style={styles.statUnit}>days</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{stats.shortestCycle}</Text>
                  <Text style={styles.statLabel}>Shortest</Text>
                  <Text style={styles.statUnit}>days</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{stats.longestCycle}</Text>
                  <Text style={styles.statLabel}>Longest</Text>
                  <Text style={styles.statUnit}>days</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statValue}>{stats.totalPeriods}</Text>
                  <Text style={styles.statLabel}>Periods</Text>
                  <Text style={styles.statUnit}>logged</Text>
                </View>
              </View>
            </View>
          )}

          {/* Cycle Length Chart */}
          {cycleData && (
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>{icons.chart} Cycle Length History</Text>
              <LineChart
                data={cycleData}
                width={width - spacing.lg * 4}
                height={200}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
              />
            </View>
          )}

          {/* Symptom Patterns */}
          {symptomData && (
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>{icons.statistics} Common Symptoms</Text>
              <LineChart
                data={{
                  labels: symptomData.labels,
                  datasets: [{ data: symptomData.data }],
                }}
                width={width - spacing.lg * 4}
                height={180}
                chartConfig={{
                  ...chartConfig,
                  color: (opacity = 1) => `rgba(245, 158, 11, ${opacity})`,
                }}
                style={styles.chart}
              />
            </View>
          )}

          {/* Mood Patterns */}
          {moodChartData && moodChartData.length > 0 && (
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>{icons.mood} Mood Distribution</Text>
              <PieChart
                data={moodChartData}
                width={width - spacing.lg * 4}
                height={200}
                chartConfig={chartConfig}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft="15"
                absolute
              />
            </View>
          )}

          {/* Period Predictions */}
          {predictions.length > 0 && (
            <View style={styles.predictionsCard}>
              <Text style={styles.sectionTitle}>{icons.calendar} Upcoming Periods</Text>
              {predictions.map((prediction, index) => (
                <View key={index} style={styles.predictionItem}>
                  <View style={styles.predictionMonth}>
                    <Text style={styles.predictionMonthText}>{prediction.month}</Text>
                  </View>
                  <View style={styles.predictionInfo}>
                    <Text style={styles.predictionDate}>{prediction.date}</Text>
                    <Text style={styles.predictionDay}>Day {prediction.day}</Text>
                  </View>
                  <Text style={styles.predictionIcon}>{icons.period}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Tips Section */}
          <View style={styles.tipsCard}>
            <Text style={styles.sectionTitle}>{icons.tip} Personalized Tips</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>{icons.nutrition}</Text>
              <Text style={styles.tipText}>
                Track your nutrition during different cycle phases to understand how food affects your symptoms.
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>{icons.exercise}</Text>
              <Text style={styles.tipText}>
                Adjust your workout intensity based on your cycle - lighter during menstruation, more intense during follicular phase.
              </Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>{icons.sleep}</Text>
              <Text style={styles.tipText}>
                Your sleep patterns may change throughout your cycle. Track sleep quality alongside cycle days.
              </Text>
            </View>
          </View>

          {/* Empty State */}
          {!stats && periods.length < 2 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>{icons.chart}</Text>
              <Text style={styles.emptyTitle}>Not Enough Data Yet</Text>
              <Text style={styles.emptyText}>
                Log at least 2 periods to see cycle insights and predictions.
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
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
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
  statsSection: {
    marginBottom: spacing.lg,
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
    minWidth: (width - spacing.lg * 4) / 2,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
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
    marginBottom: spacing.xs,
  },
  statUnit: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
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
  predictionsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  predictionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  predictionMonth: {
    backgroundColor: colors.primary + '20',
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginRight: spacing.md,
  },
  predictionMonthText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.primary,
  },
  predictionInfo: {
    flex: 1,
  },
  predictionDate: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  predictionDay: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  predictionIcon: {
    fontSize: 24,
  },
  tipsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  tipIcon: {
    fontSize: 24,
    marginRight: spacing.md,
    marginTop: spacing.xs,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  emptyCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptyText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default InsightsScreen;
