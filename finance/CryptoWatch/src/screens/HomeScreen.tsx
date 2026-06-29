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

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useCryptoStore from '../store/cryptoStore';

const HomeScreen = ({ navigation }: any) => {
  const {
    portfolioHoldings,
    getTotalPortfolioValue,
    getTotalProfitLoss,
    getTotalProfitLossPercentage,
    getTopPerformers,
    priceAlerts,
  } = useCryptoStore();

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

  const totalValue = isMounted ? getTotalPortfolioValue() : 0;
  const totalProfitLoss = isMounted ? getTotalProfitLoss() : 0;
  const totalProfitLossPercentage = isMounted ? getTotalProfitLossPercentage() : 0;
  const topPerformers = isMounted ? getTopPerformers() : [];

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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.greeting}>Welcome to CryptoWatch! 👋</Text>
            <Text style={styles.subtitle}>Track your crypto portfolio</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Portfolio Value Card */}
          <View style={styles.portfolioCard}>
            <Text style={styles.portfolioLabel}>Total Portfolio Value</Text>
            <Text style={styles.portfolioValue}>{formatCurrency(totalValue)}</Text>
            <View style={styles.portfolioStats}>
              <View style={styles.portfolioStat}>
                <Text style={styles.portfolioStatIcon}>{icons.trending}</Text>
                <View>
                  <Text style={styles.portfolioStatLabel}>24h Change</Text>
                  <Text style={[
                    styles.portfolioStatValue,
                    totalProfitLoss >= 0 ? styles.profitValue : styles.lossValue
                  ]}>
                    {formatCurrency(totalProfitLoss)} ({formatPercentage(totalProfitLossPercentage)})
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('CryptoList')}
            >
              <View style={[styles.actionIcon, { backgroundColor: colors.primary + '20' }]}>
                <Text style={styles.actionIconText}>{icons.crypto}</Text>
              </View>
              <Text style={styles.actionLabel}>Browse</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('Portfolio')}
            >
              <View style={[styles.actionIcon, { backgroundColor: colors.cryptoGreen + '20' }]}>
                <Text style={styles.actionIconText}>{icons.portfolio}</Text>
              </View>
              <Text style={styles.actionLabel}>Holdings</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('Analytics')}
            >
              <View style={[styles.actionIcon, { backgroundColor: colors.accent + '20' }]}>
                <Text style={styles.actionIconText}>{icons.analytics}</Text>
              </View>
              <Text style={styles.actionLabel}>Analytics</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('Alerts')}
            >
              <View style={[styles.actionIcon, { backgroundColor: colors.cryptoGold + '20' }]}>
                <Text style={styles.actionIconText}>{icons.alerts}</Text>
              </View>
              <Text style={styles.actionLabel}>Alerts</Text>
            </TouchableOpacity>
          </View>

          {/* Top Performers */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Top Performers 📈</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Portfolio')}>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>
            {topPerformers.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.crypto}</Text>
                <Text style={styles.emptyText}>No holdings yet</Text>
                <Text style={styles.emptySubtext}>Start tracking your crypto investments</Text>
              </View>
            ) : (
              topPerformers.map((holding) => (
                <TouchableOpacity key={holding.id} style={styles.holdingItem}>
                  <View style={[styles.holdingIcon, { backgroundColor: holding.color + '20' }]}>
                    <Text style={styles.holdingIconText}>{holding.icon}</Text>
                  </View>
                  <View style={styles.holdingInfo}>
                    <Text style={styles.holdingName}>{holding.name}</Text>
                    <Text style={styles.holdingSymbol}>{holding.symbol}</Text>
                  </View>
                  <View style={styles.holdingValues}>
                    <Text style={styles.holdingValue}>{formatCurrency(holding.totalValue)}</Text>
                    <Text style={[
                      styles.holdingChange,
                      holding.profitLossPercentage >= 0 ? styles.profitValue : styles.lossValue
                    ]}>
                      {formatPercentage(holding.profitLossPercentage)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>

          {/* Active Alerts */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Active Alerts 🔔</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Alerts')}>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>
            {priceAlerts.filter(alert => alert.isActive).length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.alerts}</Text>
                <Text style={styles.emptyText}>No active alerts</Text>
                <Text style={styles.emptySubtext}>Set price alerts for your favorite coins</Text>
              </View>
            ) : (
              priceAlerts.filter(alert => alert.isActive).slice(0, 3).map((alert) => (
                <TouchableOpacity key={alert.id} style={styles.alertItem}>
                  <View style={styles.alertIcon}>
                    <Text style={styles.alertIconText}>{alert.icon}</Text>
                  </View>
                  <View style={styles.alertInfo}>
                    <Text style={styles.alertName}>{alert.name}</Text>
                    <Text style={styles.alertCondition}>
                      {alert.condition === 'above' ? 'Above' : 'Below'} {formatCurrency(alert.targetPrice)}
                    </Text>
                  </View>
                  <Text style={styles.alertPrice}>{formatCurrency(alert.currentPrice)}</Text>
                </TouchableOpacity>
              ))
            )}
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
  greeting: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
  },
  portfolioCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  portfolioLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  portfolioValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  portfolioStats: {
    flexDirection: 'row',
  },
  portfolioStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  portfolioStatIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  portfolioStatLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  portfolioStatValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  profitValue: {
    color: colors.cryptoGreen,
  },
  lossValue: {
    color: colors.cryptoRed,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionIconText: {
    fontSize: 24,
  },
  actionLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  seeAll: {
    fontSize: fontSize.sm,
    color: colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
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
    textAlign: 'center',
  },
  holdingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadowLight,
  },
  holdingIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  holdingIconText: {
    fontSize: 20,
  },
  holdingInfo: {
    flex: 1,
  },
  holdingName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  holdingSymbol: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  holdingValues: {
    alignItems: 'flex-end',
  },
  holdingValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  holdingChange: {
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadowLight,
  },
  alertIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cryptoGold + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  alertIconText: {
    fontSize: 20,
  },
  alertInfo: {
    flex: 1,
  },
  alertName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  alertCondition: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  alertPrice: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default HomeScreen;
