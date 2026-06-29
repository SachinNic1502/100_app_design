import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useBillGuardStore from '../store/billGuardStore';

const HomeScreen = ({ navigation }: any) => {
  const { subscriptions, analytics } = useBillGuardStore();

  const [isMounted, setIsMounted] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    setIsMounted(true);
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
    return () => setIsMounted(false);
  }, []);

  const upcomingBills = subscriptions
    .filter((s) => s.isActive)
    .sort((a, b) => new Date(a.nextBillingDate).getTime() - new Date(b.nextBillingDate).getTime())
    .slice(0, 3);

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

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
              <Text style={styles.greeting}>Welcome back! 👋</Text>
              <Text style={styles.name}>BillGuard</Text>
            </View>
            <Text style={styles.subtitle}>Manage your subscriptions</Text>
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
                <Text style={styles.statIcon}>{icons.subscriptions}</Text>
              </View>
              <Text style={styles.headerStatValue}>{analytics.activeSubscriptions}</Text>
              <Text style={styles.headerStatLabel}>Active</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.money}</Text>
              </View>
              <Text style={styles.headerStatValue}>{formatCurrency(analytics.savingsPotential)}</Text>
              <Text style={styles.headerStatLabel}>Savings</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Overview Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.cardTitle}>Overview</Text>
                <Text style={styles.cardSubtitle}>Your yearly spending</Text>
              </View>
              <View style={[styles.progressBadge, { backgroundColor: colors.secondary + '20' }]}>
                <Text style={[styles.progressBadgeText, { color: colors.secondary }]}>
                  {formatCurrency(analytics.totalYearlyCost)}
                </Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '75%', backgroundColor: colors.secondary }]} />
            </View>
            <View style={styles.progressDetails}>
              <Text style={styles.progressDetailText}>{analytics.activeSubscriptions} active subscriptions • {formatCurrency(analytics.totalMonthlyCost)}/month</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <Text style={styles.sectionSubtitle}>Manage quickly</Text>
              </View>
            </View>
            <View style={styles.actionsGrid}>
              {/* Row 1 */}
              <View style={styles.actionsRow}>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('Subscriptions')}
                >
                  <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.subscriptions}</Text>
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Subscriptions</Text>
                  <Text style={styles.actionSubtitle}>{analytics.activeSubscriptions} active</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('Analytics')}
                >
                  <LinearGradient colors={[colors.secondary, colors.primary]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.analytics}</Text>
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Analytics</Text>
                  <Text style={styles.actionSubtitle}>View insights</Text>
                </TouchableOpacity>
              </View>
              {/* Row 2 */}
              <View style={styles.actionsRow}>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('Settings')}
                >
                  <LinearGradient colors={[colors.knowledge, colors.primary]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.settings}</Text>
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Settings</Text>
                  <Text style={styles.actionSubtitle}>Configure app</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.actionCard}
                  onPress={() => navigation.navigate('Subscriptions')}
                >
                  <LinearGradient colors={[colors.accent, colors.primaryDark]} style={styles.actionGradient}>
                    <Text style={styles.actionIcon}>{icons.plus}</Text>
                  </LinearGradient>
                  <Text style={styles.actionTitle}>Add New</Text>
                  <Text style={styles.actionSubtitle}>Add subscription</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Upcoming Bills */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>Upcoming Bills</Text>
                <Text style={styles.sectionSubtitle}>{upcomingBills.length} upcoming</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('Subscriptions')}>
                <View style={styles.seeAllButton}>
                  <Text style={styles.seeAll}>View All</Text>
                  <Text style={styles.seeAllArrow}>{icons.forward}</Text>
                </View>
              </TouchableOpacity>
            </View>
            {upcomingBills.map((sub, index) => (
              <TouchableOpacity 
                key={sub.id} 
                style={[styles.billCard, index === 0 && styles.billCardFirst]}
                onPress={() => navigation.navigate('Subscriptions')}
              >
                <View style={styles.billHeader}>
                  <View style={[styles.billIcon, { backgroundColor: sub.category === 'streaming' ? colors.knowledge + '20' : 
                                      sub.category === 'music' ? colors.wisdom + '20' : 
                                      sub.category === 'entertainment' ? colors.accent + '20' : 
                                      sub.category === 'productivity' ? colors.learning + '20' : colors.primary + '20' }]}>
                    <Text style={styles.billIconText}>{sub.icon}</Text>
                  </View>
                  <View style={styles.billAmount}>
                    <Text style={styles.billValue}>{formatCurrency(sub.price)}</Text>
                    <Text style={styles.billCycle}>/{sub.billingCycle}</Text>
                  </View>
                </View>
                <Text style={styles.billName}>{sub.name}</Text>
                <View style={styles.billMeta}>
                  <View style={styles.billMetaItem}>
                    <Text style={styles.billMetaIcon}>{icons.calendar}</Text>
                    <Text style={styles.billMetaText}>{new Date(sub.nextBillingDate).toLocaleDateString()}</Text>
                  </View>
                  <View style={[styles.usageBadge, { 
                    backgroundColor: sub.usage === 'high' ? colors.success + '20' : 
                                  sub.usage === 'medium' ? colors.warning + '20' : colors.danger + '20'
                  }]}>
                    <Text style={[styles.usageText, { 
                      color: sub.usage === 'high' ? colors.success : 
                            sub.usage === 'medium' ? colors.warning : colors.danger
                    }]}>{sub.usage} usage</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Savings Potential */}
          {analytics.savingsPotential > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionTitleRow}>
                  <Text style={styles.sectionTitle}>Savings Potential</Text>
                  <Text style={styles.sectionSubtitle}>{subscriptions.filter((s) => s.isActive && s.usage === 'low').length} low-usage</Text>
                </View>
              </View>
              <View style={styles.savingsCard}>
                <View style={styles.savingsIconWrapper}>
                  <Text style={styles.savingsIcon}>{icons.money}</Text>
                </View>
                <View style={styles.savingsContent}>
                  <Text style={styles.savingsTitle}>You could save</Text>
                  <Text style={styles.savingsAmount}>{formatCurrency(analytics.savingsPotential)}/month</Text>
                  <Text style={styles.savingsDescription}>By cancelling low-usage subscriptions</Text>
                </View>
                <TouchableOpacity 
                  style={styles.savingsButton}
                  onPress={() => navigation.navigate('Subscriptions')}
                >
                  <LinearGradient colors={[colors.secondary, colors.primaryDark]} style={styles.savingsButtonGradient}>
                    <Text style={styles.savingsButtonText}>Review Now</Text>
                  </LinearGradient>
                </TouchableOpacity>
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
  progressBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
  },
  progressBadgeText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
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
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '10',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
  },
  seeAll: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
    marginRight: spacing.xs,
  },
  seeAllArrow: {
    fontSize: 14,
    color: colors.primary,
  },
  actionsGrid: {
    gap: spacing.md,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  actionGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionIcon: {
    fontSize: 32,
  },
  actionTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  actionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  billCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  billCardFirst: {
    marginTop: 0,
  },
  billHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  billIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  billIconText: {
    fontSize: 28,
  },
  billAmount: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  billValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  billCycle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  billName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  billMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  billMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  billMetaIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  billMetaText: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  usageBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  usageText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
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
  savingsButton: {
    marginLeft: spacing.md,
  },
  savingsButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  savingsButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default HomeScreen;
