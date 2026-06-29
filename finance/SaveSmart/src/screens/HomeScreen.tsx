import React, { useEffect, useRef } from 'react';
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
import useSaveSmartStore from '../store/saveSmartStore';

const HomeScreen = ({ navigation }: any) => {
  const { goals, analytics, roundUp } = useSaveSmartStore();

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

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString()}`;
  };

  const progressPercentage = analytics.totalTarget > 0 
    ? (analytics.totalSaved / analytics.totalTarget) * 100 
    : 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section with Circular Progress */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Your Savings</Text>
            <Text style={styles.heroSubtitle}>Keep growing your wealth</Text>
          </View>
          
          {/* Circular Progress Indicator */}
          <View style={styles.circularProgressContainer}>
            <View style={styles.circularProgressOuter}>
              <View style={styles.circularProgressInner}>
                <LinearGradient 
                  colors={colors.gradient.primary}
                  style={styles.circularProgressFill}
                />
                <View style={styles.circularProgressCenter}>
                  <Text style={styles.circularProgressValue}>{Math.round(progressPercentage)}%</Text>
                  <Text style={styles.circularProgressLabel}>Complete</Text>
                </View>
              </View>
            </View>
            <View style={styles.circularProgressDetails}>
              <Text style={styles.circularProgressAmount}>{formatCurrency(analytics.totalSaved)}</Text>
              <Text style={styles.circularProgressTarget}>of {formatCurrency(analytics.totalTarget)}</Text>
            </View>
          </View>
        </View>

        {/* Stats Row - Horizontal Cards */}
        <Animated.View style={[styles.statsSection, { opacity: fadeAnim }]}>
          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => navigation.navigate('Goals')}
          >
            <View style={[styles.statIcon, { backgroundColor: colors.primary + '20' }]}>
              <Text style={styles.statIconText}>{icons.goals}</Text>
            </View>
            <Text style={styles.statValue}>{analytics.activeGoals}</Text>
            <Text style={styles.statLabel}>Active Goals</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => navigation.navigate('RoundUp')}
          >
            <View style={[styles.statIcon, { backgroundColor: colors.secondary + '20' }]}>
              <Text style={styles.statIconText}>{icons.roundUp}</Text>
            </View>
            <Text style={styles.statValue}>{formatCurrency(roundUp.totalSaved)}</Text>
            <Text style={styles.statLabel}>Round-up Saved</Text>
          </TouchableOpacity>
          
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: colors.accent + '20' }]}>
              <Text style={styles.statIconText}>{icons.graph}</Text>
            </View>
            <Text style={styles.statValue}>{formatCurrency(analytics.projectedMonthly)}</Text>
            <Text style={styles.statLabel}>Monthly Project</Text>
          </View>
        </Animated.View>

        {/* Main Actions - Vertical Stack */}
        <Animated.View style={[styles.actionsSection, { opacity: fadeAnim }]}>
          <Text style={styles.sectionHeader}>Quick Actions</Text>
          
          <TouchableOpacity 
            style={styles.mainActionCard}
            onPress={() => navigation.navigate('Goals')}
          >
            <LinearGradient colors={colors.gradient.primary} style={styles.mainActionGradient}>
              <View style={styles.mainActionContent}>
                <View style={styles.mainActionLeft}>
                  <Text style={styles.mainActionIcon}>{icons.goals}</Text>
                  <View style={styles.mainActionText}>
                    <Text style={styles.mainActionTitle}>View Goals</Text>
                    <Text style={styles.mainActionSubtitle}>Track your progress</Text>
                  </View>
                </View>
                <Text style={styles.mainActionArrow}>{icons.forward}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.mainActionCard}
            onPress={() => navigation.navigate('RoundUp')}
          >
            <LinearGradient colors={colors.gradient.secondary} style={styles.mainActionGradient}>
              <View style={styles.mainActionContent}>
                <View style={styles.mainActionLeft}>
                  <Text style={styles.mainActionIcon}>{icons.roundUp}</Text>
                  <View style={styles.mainActionText}>
                    <Text style={styles.mainActionTitle}>Round-up Settings</Text>
                    <Text style={styles.mainActionSubtitle}>{roundUp.enabled ? 'Currently enabled' : 'Currently disabled'}</Text>
                  </View>
                </View>
                <Text style={styles.mainActionArrow}>{icons.forward}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.mainActionCard}
            onPress={() => navigation.navigate('Goals')}
          >
            <LinearGradient colors={colors.gradient.accent} style={styles.mainActionGradient}>
              <View style={styles.mainActionContent}>
                <View style={styles.mainActionLeft}>
                  <Text style={styles.mainActionIcon}>{icons.plus}</Text>
                  <View style={styles.mainActionText}>
                    <Text style={styles.mainActionTitle}>Add New Goal</Text>
                    <Text style={styles.mainActionSubtitle}>Start saving today</Text>
                  </View>
                </View>
                <Text style={styles.mainActionArrow}>{icons.forward}</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Goals Preview - List with Different Layout */}
        <Animated.View style={[styles.goalsSection, { opacity: fadeAnim }]}>
          <View style={styles.goalsHeader}>
            <Text style={styles.goalsTitle}>Recent Goals</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Goals')}>
              <Text style={styles.goalsViewAll}>See all →</Text>
            </TouchableOpacity>
          </View>
          
          {goals.slice(0, 3).map((goal) => (
            <TouchableOpacity 
              key={goal.id} 
              style={styles.goalPreviewCard}
              onPress={() => navigation.navigate('Goals')}
            >
              <View style={styles.goalPreviewLeft}>
                <View style={[styles.goalPreviewIcon, { backgroundColor: colors.primary + '15' }]}>
                  <Text style={styles.goalPreviewIconText}>{goal.icon}</Text>
                </View>
                <View style={styles.goalPreviewInfo}>
                  <Text style={styles.goalPreviewName}>{goal.name}</Text>
                  <Text style={styles.goalPreviewProgress}>
                    {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                  </Text>
                </View>
              </View>
              <View style={styles.goalPreviewRight}>
                <Text style={styles.goalPreviewPercentage}>
                  {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                </Text>
                <View style={styles.goalPreviewMiniBar}>
                  <View 
                    style={[
                      styles.goalPreviewMiniFill, 
                      { width: `${(goal.currentAmount / goal.targetAmount) * 100}%`, backgroundColor: colors.primary }
                    ]} 
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}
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
  heroSection: {
    backgroundColor: colors.card,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusXL,
    borderBottomRightRadius: dimensions.borderRadiusXL,
    marginBottom: spacing.lg,
  },
  heroContent: {
    marginBottom: spacing.xl,
  },
  heroTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  heroSubtitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  circularProgressContainer: {
    alignItems: 'center',
  },
  circularProgressOuter: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circularProgressInner: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  circularProgressFill: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    opacity: 0.3,
  },
  circularProgressCenter: {
    backgroundColor: colors.card,
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circularProgressValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.primary,
  },
  circularProgressLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  circularProgressDetails: {
    marginTop: spacing.md,
    alignItems: 'center',
  },
  circularProgressAmount: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  circularProgressTarget: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  statIconText: {
    fontSize: 24,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actionsSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  mainActionCard: {
    marginBottom: spacing.md,
    borderRadius: dimensions.borderRadiusLarge,
    overflow: 'hidden',
    ...layout.shadow,
  },
  mainActionGradient: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  mainActionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mainActionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mainActionIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  mainActionText: {
    flex: 1,
  },
  mainActionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
    marginBottom: spacing.xs,
  },
  mainActionSubtitle: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
  },
  mainActionArrow: {
    fontSize: 20,
    color: colors.textOnPrimary,
  },
  goalsSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  goalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  goalsTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  goalsViewAll: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  goalPreviewCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...layout.shadow,
  },
  goalPreviewLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  goalPreviewIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  goalPreviewIconText: {
    fontSize: 24,
  },
  goalPreviewInfo: {
    flex: 1,
  },
  goalPreviewName: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  goalPreviewProgress: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  goalPreviewRight: {
    alignItems: 'flex-end',
    marginLeft: spacing.md,
  },
  goalPreviewPercentage: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  goalPreviewMiniBar: {
    width: 80,
    height: 4,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 2,
    overflow: 'hidden',
  },
  goalPreviewMiniFill: {
    height: '100%',
    borderRadius: 2,
  },
});

export default HomeScreen;
