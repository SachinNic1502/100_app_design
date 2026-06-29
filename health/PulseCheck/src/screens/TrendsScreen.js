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
import { LineChart } from 'react-native-chart-kit';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useVitalsStore } from '../store/vitalsStore';
import TextIcon from '../components/TextIcon';

const screenWidth = Dimensions.get('window').width - 32;

const TrendsScreen = () => {
  const { heartRateHistory, bpHistory, oxygenHistory, getHeartRateStats } = useVitalsStore();
  const stats = getHeartRateStats();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  // Prepare chart data (last 7 readings)
  const recentHR = heartRateHistory.slice(-7);
  const hrChartData = {
    labels: recentHR.map((_, i) => `${i + 1}`),
    datasets: [{
      data: recentHR.length > 0 ? recentHR.map(h => h.bpm) : [0],
      color: () => colors.heartRate,
    }],
  };
  
  const recentBP = bpHistory.slice(-7);
  const bpChartData = {
    labels: recentBP.map((_, i) => `${i + 1}`),
    datasets: [
      {
        data: recentBP.length > 0 ? recentBP.map(b => b.systolic) : [0],
        color: () => colors.bloodPressure,
      },
      {
        data: recentBP.length > 0 ? recentBP.map(b => b.diastolic) : [0],
        color: () => colors.secondary,
      },
    ],
  };
  
  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(239, 68, 68, ${opacity})`,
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
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Trends</Text>
            <Text style={styles.subtitle}>Your vital signs history</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Heart Rate Chart */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <TextIcon name={icons.heartRate} size={24} color={colors.heartRate} />
              <Text style={styles.sectionTitle}>Heart Rate</Text>
            </View>
            <View style={styles.chartCard}>
              {recentHR.length > 0 ? (
                <LineChart
                  data={hrChartData}
                  width={screenWidth - 32}
                  height={180}
                  chartConfig={chartConfig}
                  bezier
                  style={styles.chart}
                />
              ) : (
                <View style={styles.noData}>
                  <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                  <Text style={styles.noDataText}>No heart rate data yet</Text>
                </View>
              )}
            </View>
            
            {/* HR Stats */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{stats.avg || '--'}</Text>
                <Text style={styles.statLabel}>Avg BPM</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{stats.min || '--'}</Text>
                <Text style={styles.statLabel}>Min</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{stats.max || '--'}</Text>
                <Text style={styles.statLabel}>Max</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{heartRateHistory.length}</Text>
                <Text style={styles.statLabel}>Readings</Text>
              </View>
            </View>
          </View>
          
          {/* Blood Pressure Chart */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <TextIcon name={icons.bloodPressure} size={24} color={colors.bloodPressure} />
              <Text style={styles.sectionTitle}>Blood Pressure</Text>
            </View>
            <View style={styles.chartCard}>
              {recentBP.length > 0 ? (
                <LineChart
                  data={bpChartData}
                  width={screenWidth - 32}
                  height={180}
                  chartConfig={{
                    ...chartConfig,
                    color: () => colors.bloodPressure,
                  }}
                  bezier
                  style={styles.chart}
                />
              ) : (
                <View style={styles.noData}>
                  <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                  <Text style={styles.noDataText}>No BP data yet</Text>
                </View>
              )}
            </View>
            <View style={styles.bpLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.bloodPressure }]} />
                <Text style={styles.legendText}>Systolic</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.secondary }]} />
                <Text style={styles.legendText}>Diastolic</Text>
              </View>
            </View>
          </View>
          
          {/* Oxygen Levels */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <TextIcon name={icons.oxygen} size={24} color={colors.oxygen} />
              <Text style={styles.sectionTitle}>Oxygen Saturation</Text>
            </View>
            <View style={styles.oxygenCard}>
              {oxygenHistory.length > 0 ? (
                <View style={styles.oxygenGrid}>
                  {oxygenHistory.slice(-6).map((reading, index) => (
                    <View key={reading.id} style={styles.oxygenItem}>
                      <Text style={styles.oxygenValue}>{reading.percentage}%</Text>
                      <Text style={styles.oxygenTime}>
                        {new Date(reading.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </Text>
                    </View>
                  ))}
                </View>
              ) : (
                <View style={styles.noData}>
                  <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                  <Text style={styles.noDataText}>No oxygen data yet</Text>
                </View>
              )}
            </View>
          </View>
          
          {/* Recent Activity */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            {heartRateHistory.slice(-5).reverse().map((reading) => (
              <View key={reading.id} style={styles.activityItem}>
                <View style={styles.activityIcon}>
                  <TextIcon name={icons.heart} size={20} color={colors.heartRate} />
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityValue}>{reading.bpm} BPM</Text>
                  <Text style={styles.activityTime}>
                    {new Date(reading.timestamp).toLocaleString()}
                  </Text>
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
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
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
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusSmall,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadow,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  bpLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  oxygenCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    ...layout.shadow,
  },
  oxygenGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  oxygenItem: {
    flex: 1,
    minWidth: 80,
    backgroundColor: colors.oxygen + '10',
    borderRadius: dimensions.borderRadiusSmall,
    padding: spacing.md,
    alignItems: 'center',
  },
  oxygenValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.oxygen,
  },
  oxygenTime: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.heartRate + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  activityInfo: {
    flex: 1,
  },
  activityValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  activityTime: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});

export default TrendsScreen;
