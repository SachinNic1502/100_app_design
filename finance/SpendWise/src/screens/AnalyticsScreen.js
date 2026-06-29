import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { LineChart } from 'react-native-chart-kit';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useFinanceStore from '../store/financeStore';
import { categories } from '../store/financeStore';

const AnalyticsScreen = ({ navigation }) => {
  const { transactions, profile, getTotalIncome, getTotalExpenses, getMonthlySpending } = useFinanceStore();
  const [isMounted, setIsMounted] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    setIsMounted(true);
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
    return () => setIsMounted(false);
  }, []);

  const totalIncome = isMounted ? getTotalIncome() : 0;
  const totalExpenses = isMounted ? getTotalExpenses() : 0;
  const balance = isMounted ? totalIncome - totalExpenses : 0;

  const getCategorySpending = () => {
    const categoryTotals = {};
    transactions.forEach(t => {
      if (t.type === 'expense') {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
      }
    });
    return Object.entries(categoryTotals).map(([categoryId, amount]) => {
      const category = categories.find(c => c.id === categoryId);
      return {
        name: category?.name || 'Other',
        amount,
        icon: category?.icon || icons.receipt,
        color: category?.color || colors.textSecondary,
      };
    }).sort((a, b) => b.amount - a.amount);
  };

  const getMonthlyData = () => {
    const monthlyData = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const month = date.getMonth();
      const year = date.getFullYear();
      const spending = getMonthlySpending(month, year);
      monthlyData.push({
        label: date.toLocaleDateString('en-US', { month: 'short' }),
        value: spending,
      });
    }
    return monthlyData;
  };

  const categorySpending = getCategorySpending();
  const monthlyData = getMonthlyData();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.analytics}</Text>
            <Text style={styles.headerTitle}>Analytics</Text>
            <Text style={styles.headerSubtitle}>Financial insights & trends</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Summary Cards */}
          <View style={styles.summaryGrid}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.income}</Text>
              <Text style={styles.summaryLabel}>Total Income</Text>
              <Text style={styles.summaryValue}>{profile.currency}{totalIncome.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.expense}</Text>
              <Text style={styles.summaryLabel}>Total Expenses</Text>
              <Text style={styles.summaryValue}>{profile.currency}{totalExpenses.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.wallet}</Text>
              <Text style={styles.summaryLabel}>Net Balance</Text>
              <Text style={[
                styles.summaryValue,
                balance >= 0 ? styles.positiveValue : styles.negativeValue
              ]}>
                {profile.currency}{balance.toFixed(2)}
              </Text>
            </View>
          </View>

          {/* Spending Trend Chart */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>{icons.graph} Monthly Spending Trend</Text>
            {/* <LineChart
              data={{
                labels: monthlyData.map(d => d.label),
                datasets: [{
                  data: monthlyData.map(d => d.value),
                }]
              }}
              width={dimensions.width - spacing.lg * 2}
              height={220}
              chartConfig={{
                backgroundColor: colors.card,
                backgroundGradientFrom: colors.card,
                backgroundGradientTo: colors.card,
                decimalPlaces: 0,
                color: (opacity = 1) => colors.primary,
                labelColor: (opacity = 1) => colors.textSecondary,
                style: {
                  borderRadius: dimensions.borderRadius,
                },
                propsForDots: {
                  r: '4',
                  strokeWidth: '2',
                  stroke: colors.primary,
                },
              }}
              bezier
              style={styles.chart}
            /> */}
            <View style={styles.chart}>
              <Text style={styles.emptyText}>Chart temporarily disabled</Text>
            </View>
          </View>

          {/* Spending by Category */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Spending by Category</Text>
            {categorySpending.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.chart}</Text>
                <Text style={styles.emptyText}>No spending data yet</Text>
                <Text style={styles.emptySubtext}>Add transactions to see analytics</Text>
              </View>
            ) : (
              categorySpending.map((item, index) => {
                const percentage = totalExpenses > 0 ? (item.amount / totalExpenses) * 100 : 0;
                return (
                  <View key={index} style={styles.categoryItem}>
                    <View style={styles.categoryHeader}>
                      <View style={[styles.categoryIcon, { backgroundColor: item.color + '20' }]}>
                        <Text style={styles.categoryIconText}>{item.icon}</Text>
                      </View>
                      <View style={styles.categoryInfo}>
                        <Text style={styles.categoryName}>{item.name}</Text>
                        <Text style={styles.categoryAmount}>{profile.currency}{item.amount.toFixed(2)}</Text>
                      </View>
                      <Text style={styles.categoryPercentage}>{percentage.toFixed(0)}%</Text>
                    </View>
                    <View style={styles.categoryBar}>
                      <View style={[
                        styles.categoryBarFill,
                        { width: `${percentage}%`, backgroundColor: item.color }
                      ]} />
                    </View>
                  </View>
                );
              })
            )}
          </View>

          {/* Insights */}
          <View style={styles.insightsCard}>
            <Text style={styles.insightsTitle}>{icons.tip} Financial Insights</Text>
            <View style={styles.insightItem}>
              <Text style={styles.insightIcon}>{icons.arrowUp}</Text>
              <Text style={styles.insightText}>Top spending category: {categorySpending[0]?.name || 'None'}</Text>
            </View>
            <View style={styles.insightItem}>
              <Text style={styles.insightIcon}>{icons.savings}</Text>
              <Text style={styles.insightText}>
                Savings rate: {totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0}%
              </Text>
            </View>
            <View style={styles.insightItem}>
              <Text style={styles.insightIcon}>{icons.calendar}</Text>
              <Text style={styles.insightText}>This month's spending: {profile.currency}{getMonthlySpending(new Date().getMonth(), new Date().getFullYear()).toFixed(2)}</Text>
            </View>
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
  },
  summaryGrid: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadow,
  },
  summaryIcon: {
    fontSize: 24,
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  summaryValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.xs,
  },
  positiveValue: {
    color: colors.income,
  },
  negativeValue: {
    color: colors.expense,
  },
  chartCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadowLarge,
  },
  chartTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  chart: {
    borderRadius: dimensions.borderRadius,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  emptyState: {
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
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  categoryItem: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  categoryIconText: {
    fontSize: 20,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  categoryAmount: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  categoryPercentage: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.primary,
  },
  categoryBar: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  categoryBarFill: {
    height: '100%',
  },
  insightsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  insightsTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  insightIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  insightText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
});

export default AnalyticsScreen;
