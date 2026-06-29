import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { LineChart, BarChart } from 'react-native-chart-kit';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWeightStore, getBMICategory } from '../store/weightStore';

const { width: screenWidth } = Dimensions.get('window');

const ProgressScreen = ({ navigation }) => {
  const { 
    weights, 
    profile, 
    goal, 
    getWeightChange,
    getWeeklyAverage,
    getBMI,
    getGoalProgress 
  } = useWeightStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const getFilteredWeights = () => {
    const now = new Date();
    let cutoffDate;
    
    switch (selectedPeriod) {
      case 'week':
        cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case 'quarter':
        cutoffDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      default:
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }
    
    return weights
      .filter(w => new Date(w.date) >= cutoffDate)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  };
  
  const getChartData = () => {
    const filteredWeights = getFilteredWeights();
    
    if (filteredWeights.length === 0) {
      return {
        labels: ['No data'],
        datasets: [{
          data: [0],
        }],
      };
    }
    
    const labels = filteredWeights.map(w => {
      const date = new Date(w.date);
      if (selectedPeriod === 'week') {
        return date.toLocaleDateString('en-US', { weekday: 'short' });
      } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      }
    });
    
    const weightData = filteredWeights.map(w => w.weight);
    const bmiData = filteredWeights.map(w => {
      const bmi = calculateBMI(w.weight, profile.height);
      return parseFloat(bmi.toFixed(1));
    });
    
    return {
      labels,
      datasets: [
        {
          data: weightData,
          color: (opacity = 1) => `rgba(79, 70, 229, ${opacity})`,
          strokeWidth: 2,
        },
        {
          data: bmiData,
          color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
          strokeWidth: 2,
        },
      ],
    };
  };
  
  const calculateBMI = (weight, height) => {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
  };
  
  const getStats = () => {
    const filteredWeights = getFilteredWeights();
    if (filteredWeights.length === 0) return { avg: 0, min: 0, max: 0, trend: 0 };
    
    const weightValues = filteredWeights.map(w => w.weight);
    const avg = weightValues.reduce((a, b) => a + b, 0) / weightValues.length;
    const min = Math.min(...weightValues);
    const max = Math.max(...weightValues);
    const trend = getWeightChange(selectedPeriod === 'week' ? 7 : selectedPeriod === 'month' ? 30 : 90);
    
    return { avg, min, max, trend };
  };
  
  const getBMIData = () => {
    const filteredWeights = getFilteredWeights();
    if (filteredWeights.length === 0) return [];
    
    return filteredWeights.map(w => {
      const bmi = calculateBMI(w.weight, profile.height);
      const category = getBMICategory(bmi);
      return {
        label: category.label,
        value: 1,
        color: category.color,
      };
    });
  };
  
  const chartData = getChartData();
  const stats = getStats();
  const bmiData = getBMIData();
  const progress = getGoalProgress();
  
  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(79, 70, 229, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
    style: {
      borderRadius: dimensions.borderRadius,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: colors.primary,
    },
    propsForLabels: {
      fontSize: fontSize.sm,
    },
  };
  
  const periods = [
    { key: 'week', label: 'Week', icon: '📅' },
    { key: 'month', label: 'Month', icon: '📆' },
    { key: 'quarter', label: 'Quarter', icon: '📊' },
  ];
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Progress</Text>
            <Text style={styles.subtitle}>Visualize your weight journey</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Period Selector */}
          <View style={styles.periodSection}>
            <Text style={styles.sectionTitle}>Time Period</Text>
            <View style={styles.periodSelector}>
              {periods.map((period) => (
                <TouchableOpacity
                  key={period.key}
                  style={[
                    styles.periodBtn,
                    selectedPeriod === period.key && styles.periodBtnActive,
                  ]}
                  onPress={() => setSelectedPeriod(period.key)}
                >
                  <Text style={styles.periodIcon}>{period.icon}</Text>
                  <Text style={[
                    styles.periodLabel,
                    selectedPeriod === period.key && styles.periodLabelActive,
                  ]}>
                    {period.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* Weight Trend Chart */}
          <View style={styles.chartSection}>
            <Text style={styles.sectionTitle}>Weight & BMI Trends</Text>
            <View style={styles.chartCard}>
              {getFilteredWeights().length > 0 ? (
                <LineChart
                  data={chartData}
                  width={screenWidth - spacing.lg * 2}
                  height={220}
                  chartConfig={chartConfig}
                  bezier
                  style={styles.chart}
                />
              ) : (
                <View style={styles.emptyChart}>
                  <Text style={styles.emptyChartIcon}>📈</Text>
                  <Text style={styles.emptyChartText}>No data for this period</Text>
                  <Text style={styles.emptyChartSubtext}>Add weight records to see trends</Text>
                </View>
              )}
            </View>
          </View>
          
          {/* Statistics */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Statistics</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>📊</Text>
                <Text style={styles.statLabel}>Average</Text>
                <Text style={styles.statValue}>{stats.avg.toFixed(1)} kg</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>📉</Text>
                <Text style={styles.statLabel}>Min</Text>
                <Text style={styles.statValue}>{stats.min.toFixed(1)} kg</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>📈</Text>
                <Text style={styles.statLabel}>Max</Text>
                <Text style={styles.statValue}>{stats.max.toFixed(1)} kg</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>📊</Text>
                <Text style={styles.statLabel}>Change</Text>
                <Text style={[
                  styles.statValue,
                  { color: stats.trend < 0 ? colors.success : stats.trend > 0 ? colors.error : colors.textSecondary }
                ]}>
                  {stats.trend > 0 ? '+' : ''}{stats.trend.toFixed(1)} kg
                </Text>
              </View>
            </View>
          </View>
          
          {/* BMI Distribution */}
          <View style={styles.bmiSection}>
            <Text style={styles.sectionTitle}>BMI Distribution</Text>
            <View style={styles.bmiCard}>
              <View style={styles.bmiLegend}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendColor, { backgroundColor: colors.underweight }]} />
                  <Text style={styles.legendLabel}>Underweight</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendColor, { backgroundColor: colors.normal }]} />
                  <Text style={styles.legendLabel}>Normal</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendColor, { backgroundColor: colors.overweight }]} />
                  <Text style={styles.legendLabel}>Overweight</Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendColor, { backgroundColor: colors.obese }]} />
                  <Text style={styles.legendLabel}>Obese</Text>
                </View>
              </View>
              <View style={styles.currentBMI}>
                <Text style={styles.currentBMILabel}>Current BMI</Text>
                <Text style={styles.currentBMIValue}>{getBMI().toFixed(1)}</Text>
                <Text style={styles.currentBMICategory}>{getBMICategory(getBMI()).label}</Text>
              </View>
            </View>
          </View>
          
          {/* Goal Progress */}
          <View style={styles.goalSection}>
            <Text style={styles.sectionTitle}>Goal Progress</Text>
            <View style={styles.goalCard}>
              <View style={styles.goalHeader}>
                <View>
                  <Text style={styles.goalTitle}>Target Weight</Text>
                  <Text style={styles.goalTarget}>{goal.targetWeight} kg</Text>
                </View>
                <View style={styles.goalPercentage}>
                  <Text style={styles.goalPercentageText}>{progress.percentage.toFixed(0)}%</Text>
                  <Text style={styles.goalPercentageLabel}>Complete</Text>
                </View>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[styles.progressFill, { width: `${Math.min(progress.percentage, 100)}%` }]}
                />
              </View>
              <View style={styles.goalStats}>
                <View style={styles.goalStat}>
                  <Text style={styles.goalStatLabel}>Lost</Text>
                  <Text style={styles.goalStatValue}>{progress.lost.toFixed(1)} kg</Text>
                </View>
                <View style={styles.goalStat}>
                  <Text style={styles.goalStatLabel}>Remaining</Text>
                  <Text style={styles.goalStatValue}>{progress.remaining.toFixed(1)} kg</Text>
                </View>
              </View>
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
  periodSection: {
    marginBottom: spacing.xl,
  },
  periodSelector: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  periodBtn: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadow,
  },
  periodBtnActive: {
    backgroundColor: colors.primary,
  },
  periodIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  periodLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  periodLabelActive: {
    color: colors.textLight,
  },
  chartSection: {
    marginBottom: spacing.xl,
  },
  chartCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  chart: {
    marginVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
  },
  emptyChart: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyChartIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyChartText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptyChartSubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  statsSection: {
    marginBottom: spacing.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: spacing.sm,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  bmiSection: {
    marginBottom: spacing.xl,
  },
  bmiCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  bmiLegend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  legendLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  currentBMI: {
    alignItems: 'center',
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  currentBMILabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  currentBMIValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  currentBMICategory: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  goalSection: {
    marginBottom: spacing.xl,
  },
  goalCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  goalTitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  goalTarget: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  goalPercentage: {
    alignItems: 'center',
  },
  goalPercentageText: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.primary,
  },
  goalPercentageLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
    marginBottom: spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  goalStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  goalStat: {
    alignItems: 'center',
    flex: 1,
  },
  goalStatLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  goalStatValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});

export default ProgressScreen;
