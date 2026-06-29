import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useBillGuardStore from '../store/billGuardStore';

const AnalyticsScreen = ({ navigation }: any) => {
  const { analytics, subscriptions } = useBillGuardStore();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const categoryData = [
    { name: 'Entertainment', value: analytics.categoryBreakdown.entertainment, icon: icons.netflix, color: colors.accent },
    { name: 'Productivity', value: analytics.categoryBreakdown.productivity, icon: icons.adobe, color: colors.learning },
    { name: 'Streaming', value: analytics.categoryBreakdown.streaming, icon: icons.youtube, color: colors.knowledge },
    { name: 'Music', value: analytics.categoryBreakdown.music, icon: icons.spotify, color: colors.wisdom },
    { name: 'Cloud', value: analytics.categoryBreakdown.cloud, icon: icons.dropbox, color: colors.secondary },
    { name: 'Other', value: analytics.categoryBreakdown.other, icon: icons.card, color: colors.primary },
  ];

  const maxValue = Math.max(...categoryData.map((c) => c.value));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient 
          colors={[colors.primary, colors.accent, colors.primaryDark]} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.headerTop}>
              <Text style={styles.greeting}>Analytics</Text>
              <Text style={styles.name}>Spending Insights</Text>
            </View>
            <Text style={styles.subtitle}>Understand your subscriptions</Text>
          </Animated.View>
          
          {/* Floating Stats */}
          <Animated.View style={[styles.headerStats, { opacity: fadeAnim }]}>
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.card}</Text>
              </View>
              <Text style={styles.headerStatValue}>{formatCurrency(analytics.totalMonthlyCost)}</Text>
              <Text style={styles.headerStatLabel}>Monthly</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.money}</Text>
              </View>
              <Text style={styles.headerStatValue}>{formatCurrency(analytics.savingsPotential)}</Text>
              <Text style={styles.headerStatLabel}>Savings</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.trophy}</Text>
              </View>
              <Text style={styles.headerStatValue}>{analytics.activeSubscriptions}</Text>
              <Text style={styles.headerStatLabel}>Active</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Total Spending Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.cardTitle}>Total Spending</Text>
                <Text style={styles.cardSubtitle}>Monthly breakdown</Text>
              </View>
            </View>
            <View style={styles.spendingGrid}>
              <View style={styles.spendingItem}>
                <Text style={styles.spendingLabel}>Monthly</Text>
                <Text style={styles.spendingValue}>{formatCurrency(analytics.totalMonthlyCost)}</Text>
              </View>
              <View style={styles.spendingDivider} />
              <View style={styles.spendingItem}>
                <Text style={styles.spendingLabel}>Yearly</Text>
                <Text style={styles.spendingValue}>{formatCurrency(analytics.totalYearlyCost)}</Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '75%', backgroundColor: colors.secondary }]} />
            </View>
            <View style={styles.progressDetails}>
              <Text style={styles.progressDetailText}>{analytics.activeSubscriptions} active subscriptions • {formatCurrency(analytics.savingsPotential)} potential savings</Text>
            </View>
          </View>

          {/* Category Breakdown */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Category Breakdown</Text>
                <Text style={styles.sectionSubtitle}>{categoryData.filter((c) => c.value > 0).length} categories</Text>
              </View>
            </View>
            {categoryData.map((category) => (
              category.value > 0 && (
                <View key={category.name} style={styles.categoryCard}>
                  <View style={styles.categoryHeader}>
                    <View style={[styles.categoryIcon, { backgroundColor: category.color + '20' }]}>
                      <Text style={styles.categoryIconText}>{category.icon}</Text>
                    </View>
                    <View style={styles.categoryNameRow}>
                      <Text style={styles.categoryName}>{category.name}</Text>
                      <Text style={styles.categoryValue}>{formatCurrency(category.value)}/mo</Text>
                    </View>
                  </View>
                  <View style={styles.categoryProgressBar}>
                    <View 
                      style={[
                        styles.categoryProgressFill, 
                        { width: `${(category.value / maxValue) * 100}%`, backgroundColor: category.color }
                      ]} 
                    />
                  </View>
                  <Text style={styles.categoryPercentage}>
                    {maxValue > 0 ? Math.round((category.value / analytics.totalMonthlyCost) * 100) : 0}% of total
                  </Text>
                </View>
              )
            ))}
          </View>

          {/* Usage Analysis */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Usage Analysis</Text>
                <Text style={styles.sectionSubtitle}>Optimize spending</Text>
              </View>
            </View>
            <View style={styles.usageGrid}>
              <View style={styles.usageCard}>
                <View style={[styles.usageIconBg, { backgroundColor: colors.success + '20' }]}>
                  <Text style={styles.usageIcon}>{icons.star}</Text>
                </View>
                <Text style={styles.usageLabel}>High Usage</Text>
                <Text style={styles.usageValue}>
                  {subscriptions.filter((s) => s.isActive && s.usage === 'high').length} subs
                </Text>
              </View>
              <View style={styles.usageCard}>
                <View style={[styles.usageIconBg, { backgroundColor: colors.warning + '20' }]}>
                  <Text style={styles.usageIcon}>{icons.warning}</Text>
                </View>
                <Text style={styles.usageLabel}>Medium Usage</Text>
                <Text style={styles.usageValue}>
                  {subscriptions.filter((s) => s.isActive && s.usage === 'medium').length} subs
                </Text>
              </View>
              <View style={styles.usageCard}>
                <View style={[styles.usageIconBg, { backgroundColor: colors.danger + '20' }]}>
                  <Text style={styles.usageIcon}>{icons.danger}</Text>
                </View>
                <Text style={styles.usageLabel}>Low Usage</Text>
                <Text style={styles.usageValue}>
                  {subscriptions.filter((s) => s.isActive && s.usage === 'low').length} subs
                </Text>
              </View>
            </View>
          </View>

          {/* Savings Opportunity */}
          {analytics.savingsPotential > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Text style={styles.sectionTitle}>Savings Opportunity</Text>
                  <Text style={styles.sectionSubtitle}>{subscriptions.filter((s) => s.isActive && s.usage === 'low').length} low-usage</Text>
                </View>
              </View>
              <View style={styles.savingsCard}>
                <View style={styles.savingsIconWrapper}>
                  <Text style={styles.savingsIcon}>{icons.money}</Text>
                </View>
                <View style={styles.savingsContent}>
                  <Text style={styles.savingsTitle}>Potential Monthly Savings</Text>
                  <Text style={styles.savingsAmount}>{formatCurrency(analytics.savingsPotential)}</Text>
                  <Text style={styles.savingsDescription}>
                    From {subscriptions.filter((s) => s.isActive && s.usage === 'low').length} low-usage subscriptions
                  </Text>
                </View>
              </View>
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
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  headerTop: {
    marginBottom: spacing.sm,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  headerStat: {
    alignItems: 'center',
  },
  statIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  statIcon: {
    fontSize: 18,
  },
  headerStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  headerStatLabel: {
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.7)',
  },
  headerDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  greeting: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.xs,
  },
  name: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.7)',
  },
  content: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  cardTitleRow: {
    flex: 1,
  },
  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  cardSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  spendingGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: spacing.md,
  },
  spendingItem: {
    alignItems: 'center',
  },
  spendingLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  spendingValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  spendingDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressDetails: {
    marginTop: spacing.xs,
  },
  progressDetailText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitleRow: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  categoryCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  categoryIconText: {
    fontSize: 24,
  },
  categoryNameRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  categoryValue: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  categoryProgressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginBottom: spacing.xs,
    overflow: 'hidden',
  },
  categoryProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  categoryPercentage: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  usageGrid: {
    gap: spacing.md,
  },
  usageCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  usageIconBg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  usageIcon: {
    fontSize: 28,
  },
  usageLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  usageValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  savingsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    ...layout.shadow,
  },
  savingsIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.secondary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  savingsIcon: {
    fontSize: 28,
  },
  savingsContent: {
    flex: 1,
  },
  savingsTitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  savingsAmount: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  savingsDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});

export default AnalyticsScreen;
