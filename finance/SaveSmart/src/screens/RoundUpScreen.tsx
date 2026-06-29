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
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useSaveSmartStore from '../store/saveSmartStore';

const RoundUpScreen = ({ navigation }: any) => {
  const { roundUp, goals, updateRoundUp } = useSaveSmartStore();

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
    return `$${amount.toLocaleString()}`;
  };

  const targetGoal = goals.find((g) => g.id === roundUp.targetGoalId);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section with Coin Animation Concept */}
        <View style={styles.heroSection}>
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Round-up Savings</Text>
            <Text style={styles.heroSubtitle}>Save your spare change automatically</Text>
          </View>
          
          {/* Coin Visualization */}
          <View style={styles.coinContainer}>
            <View style={styles.coinOuter}>
              <View style={styles.coinInner}>
                <LinearGradient 
                  colors={[colors.accent, colors.accentDark]}
                  style={styles.coinGradient}
                />
                <View style={styles.coinCenter}>
                  <Text style={styles.coinIcon}>{icons.coin}</Text>
                  <Text style={styles.coinAmount}>{formatCurrency(roundUp.totalSaved)}</Text>
                  <Text style={styles.coinLabel}>Total Saved</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Quick Stats */}
          <View style={styles.quickStats}>
            <View style={styles.quickStatItem}>
              <Text style={styles.quickStatValue}>{formatCurrency(roundUp.monthlyAverage)}</Text>
              <Text style={styles.quickStatLabel}>Monthly Avg</Text>
            </View>
            <View style={styles.quickStatDivider} />
            <View style={styles.quickStatItem}>
              <Text style={styles.quickStatValue}>${roundUp.roundTo}</Text>
              <Text style={styles.quickStatLabel}>Round To</Text>
            </View>
          </View>
        </View>

        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Toggle Status Card */}
          <TouchableOpacity 
            style={styles.toggleCard}
            onPress={() => updateRoundUp({ enabled: !roundUp.enabled })}
          >
            <View style={styles.toggleContent}>
              <View style={[styles.toggleIcon, { backgroundColor: roundUp.enabled ? colors.success + '20' : colors.border }]}>
                <Text style={[styles.toggleIconText, { color: roundUp.enabled ? colors.success : colors.textSecondary }]}>
                  {roundUp.enabled ? icons.check : icons.close}
                </Text>
              </View>
              <View style={styles.toggleText}>
                <Text style={styles.toggleTitle}>{roundUp.enabled ? 'Round-up Active' : 'Round-up Disabled'}</Text>
                <Text style={styles.toggleSubtitle}>
                  {roundUp.enabled ? 'Saving automatically to your goals' : 'Tap to enable automatic savings'}
                </Text>
              </View>
              <View style={[styles.toggleSwitch, roundUp.enabled && styles.toggleSwitchActive]}>
                <View style={[styles.toggleKnob, roundUp.enabled && styles.toggleKnobActive]} />
              </View>
            </View>
          </TouchableOpacity>

          {/* Settings Section */}
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>Settings</Text>
            
            {/* Round To Selector */}
            <View style={styles.settingBlock}>
              <Text style={styles.settingLabel}>Round Up To</Text>
              <View style={styles.roundToContainer}>
                {[1, 5, 10].map((value) => (
                  <TouchableOpacity
                    key={value}
                    style={[
                      styles.roundToOption,
                      roundUp.roundTo === value && styles.roundToOptionActive
                    ]}
                    onPress={() => updateRoundUp({ roundTo: value as 1 | 5 | 10 })}
                  >
                    <Text style={[
                      styles.roundToOptionText,
                      roundUp.roundTo === value && styles.roundToOptionTextActive
                    ]}>
                      ${value}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Target Goal */}
            <View style={styles.settingBlock}>
              <Text style={styles.settingLabel}>Target Goal</Text>
              <TouchableOpacity 
                style={styles.goalCard}
                onPress={() => navigation.navigate('Goals')}
              >
                <View style={styles.goalCardLeft}>
                  <View style={[styles.goalCardIcon, { backgroundColor: colors.primary + '15' }]}>
                    <Text style={styles.goalCardIconText}>{targetGoal?.icon || icons.goals}</Text>
                  </View>
                  <View style={styles.goalCardInfo}>
                    <Text style={styles.goalCardName}>{targetGoal?.name || 'Select a goal'}</Text>
                    <Text style={styles.goalCardProgress}>
                      {targetGoal ? formatCurrency(targetGoal.currentAmount) : 'Choose where to save'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.goalCardArrow}>{icons.forward}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* How It Works - Visual Flow */}
          <View style={styles.howItWorksSection}>
            <Text style={styles.sectionTitle}>How It Works</Text>
            <View style={styles.flowContainer}>
              <View style={styles.flowStep}>
                <View style={[styles.flowDot, { backgroundColor: colors.secondary }]}>
                  <Text style={styles.flowDotText}>1</Text>
                </View>
                <View style={styles.flowContent}>
                  <Text style={styles.flowTitle}>Spend Money</Text>
                  <Text style={styles.flowDescription}>Make a purchase like coffee for $4.50</Text>
                </View>
              </View>
              <View style={styles.flowConnector} />
              <View style={styles.flowStep}>
                <View style={[styles.flowDot, { backgroundColor: colors.accent }]}>
                  <Text style={styles.flowDotText}>2</Text>
                </View>
                <View style={styles.flowContent}>
                  <Text style={styles.flowTitle}>Round Up</Text>
                  <Text style={styles.flowDescription}>We round up to the nearest ${roundUp.roundTo}</Text>
                </View>
              </View>
              <View style={styles.flowConnector} />
              <View style={styles.flowStep}>
                <View style={[styles.flowDot, { backgroundColor: colors.primary }]}>
                  <Text style={styles.flowDotText}>3</Text>
                </View>
                <View style={styles.flowContent}>
                  <Text style={styles.flowTitle}>Save Change</Text>
                  <Text style={styles.flowDescription}>The difference goes to your goal</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Stats Overview */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Your Impact</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Text style={styles.statBoxIcon}>{icons.coin}</Text>
                <Text style={styles.statBoxValue}>{formatCurrency(roundUp.totalSaved)}</Text>
                <Text style={styles.statBoxLabel}>Total Saved</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statBoxIcon}>{icons.graph}</Text>
                <Text style={styles.statBoxValue}>{formatCurrency(roundUp.monthlyAverage)}</Text>
                <Text style={styles.statBoxLabel}>Monthly</Text>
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
    marginBottom: spacing.lg,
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
  coinContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  coinOuter: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinInner: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  coinGradient: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    opacity: 0.3,
  },
  coinCenter: {
    backgroundColor: colors.card,
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  coinAmount: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  coinLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
  },
  quickStatItem: {
    alignItems: 'center',
  },
  quickStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  quickStatLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  quickStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  toggleCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  toggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  toggleIconText: {
    fontSize: 24,
  },
  toggleText: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  toggleSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  toggleSwitch: {
    width: 52,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.border,
    padding: 2,
  },
  toggleSwitchActive: {
    backgroundColor: colors.success,
  },
  toggleKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.card,
  },
  toggleKnobActive: {
    transform: [{ translateX: 24 }],
  },
  settingsSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  settingBlock: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  settingLabel: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  roundToContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  roundToOption: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  roundToOptionActive: {
    backgroundColor: colors.primary + '20',
    borderColor: colors.primary,
  },
  roundToOptionText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  roundToOptionTextActive: {
    color: colors.primary,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  goalCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  goalCardIconText: {
    fontSize: 24,
  },
  goalCardInfo: {
    flex: 1,
  },
  goalCardName: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  goalCardProgress: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  goalCardArrow: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  howItWorksSection: {
    marginBottom: spacing.xl,
  },
  flowContainer: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  flowStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  flowDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  flowDotText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  flowContent: {
    flex: 1,
  },
  flowTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  flowDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  flowConnector: {
    height: 20,
    marginLeft: 16,
    borderLeftWidth: 2,
    borderLeftColor: colors.border,
    marginVertical: spacing.sm,
  },
  statsSection: {
    marginBottom: spacing.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  statBoxIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  statBoxValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statBoxLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
});

export default RoundUpScreen;
