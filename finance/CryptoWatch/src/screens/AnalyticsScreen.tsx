import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { LineChart, BarChart } from 'react-native-chart-kit';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useCryptoStore from '../store/cryptoStore';

const AnalyticsScreen = ({ navigation }: any) => {
  const { portfolioHoldings, getTotalPortfolioValue, cryptocurrencies } = useCryptoStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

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

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
  };

  // Mock data for charts
  const portfolioData = portfolioHoldings.map(h => ({
    name: h.symbol,
    value: h.totalValue,
  }));

  const chartConfig = {
    backgroundColor: colors.card,
    backgroundGradientFrom: colors.card,
    backgroundGradientTo: colors.card,
    decimalPlaces: 0,
    color: (opacity: number = 1) => colors.primary,
    labelColor: (opacity: number = 1) => colors.textSecondary,
    style: {
      borderRadius: dimensions.borderRadius,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: colors.primary,
    },
  };

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [30000, 35000, 32000, 40000, 45000, 51000],
        color: (opacity: number = 1) => `rgba(99, 102, 241, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  const barChartData = {
    labels: portfolioHoldings.map(h => h.symbol),
    datasets: [
      {
        data: portfolioHoldings.map(h => h.totalValue),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerTitle}>Analytics</Text>
            <Text style={styles.headerSubtitle}>Portfolio performance insights</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Portfolio Value Chart */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Portfolio Value Over Time</Text>
            <LineChart
              data={lineChartData}
              width={Dimensions.get('window').width - spacing.lg * 2}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>

          {/* Holdings Distribution */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Holdings Distribution</Text>
            {portfolioHoldings.length > 0 ? (
              <BarChart
                data={barChartData}
                width={Dimensions.get('window').width - spacing.lg * 2}
                height={220}
                chartConfig={chartConfig}
                yAxisLabel=""
                yAxisSuffix=""
                style={styles.chart}
              />
            ) : (
              <View style={styles.emptyChart}>
                <Text style={styles.emptyIcon}>{icons.analytics}</Text>
                <Text style={styles.emptyText}>No data to display</Text>
              </View>
            )}
          </View>

          {/* Performance Stats */}
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>Performance Metrics</Text>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Total Value</Text>
              <Text style={styles.statValue}>{formatCurrency(getTotalPortfolioValue())}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Number of Holdings</Text>
              <Text style={styles.statValue}>{portfolioHoldings.length}</Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Best Performer</Text>
              <Text style={styles.statValue}>
                {portfolioHoldings.length > 0
                  ? portfolioHoldings.reduce((best, h) =>
                      h.profitLossPercentage > best.profitLossPercentage ? h : best
                    ).symbol
                  : 'N/A'}
              </Text>
            </View>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Market Diversity</Text>
              <Text style={styles.statValue}>
                {portfolioHoldings.length > 0
                  ? `${portfolioHoldings.length} assets`
                  : 'N/A'}
              </Text>
            </View>
          </View>

          {/* Market Overview */}
          <View style={styles.marketCard}>
            <Text style={styles.marketTitle}>Market Overview</Text>
            {cryptocurrencies.slice(0, 3).map((crypto) => (
              <View key={crypto.id} style={styles.marketItem}>
                <View style={[styles.marketIcon, { backgroundColor: crypto.color + '20' }]}>
                  <Text style={styles.marketIconText}>{crypto.icon}</Text>
                </View>
                <View style={styles.marketInfo}>
                  <Text style={styles.marketName}>{crypto.name}</Text>
                  <Text style={styles.marketSymbol}>{crypto.symbol}</Text>
                </View>
                <Text style={styles.marketPrice}>{formatCurrency(crypto.currentPrice)}</Text>
                <Text style={[
                  styles.marketChange,
                  crypto.priceChangePercentage24h >= 0 ? styles.profitValue : styles.lossValue
                ]}>
                  {formatPercentage(crypto.priceChangePercentage24h)}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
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
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
  },
  chartCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  chartTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  chart: {
    marginVertical: spacing.md,
  },
  emptyChart: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  statsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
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
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  statLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  statValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  marketCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  marketTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  marketItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  marketIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  marketIconText: {
    fontSize: 20,
  },
  marketInfo: {
    flex: 1,
  },
  marketName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  marketSymbol: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  marketPrice: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginRight: spacing.md,
  },
  marketChange: {
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  profitValue: {
    color: colors.cryptoGreen,
  },
  lossValue: {
    color: colors.cryptoRed,
  },
});

export default AnalyticsScreen;
