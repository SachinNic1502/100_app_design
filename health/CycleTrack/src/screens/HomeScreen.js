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

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useCycleStore } from '../store/cycleStore';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const {
    profile,
    getCycleDay,
    getCurrentPhase,
    getNextPeriodDate,
    getDaysUntilPeriod,
    getFertileWindow,
    getOvulationDate,
    updateTodayData,
    todayData,
  } = useCycleStore();

  const [selectedFlow, setSelectedFlow] = useState(todayData.flow);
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

  const cycleDay = getCycleDay();
  const currentPhase = getCurrentPhase();
  const nextPeriod = getNextPeriodDate();
  const daysUntilPeriod = getDaysUntilPeriod();
  const fertileWindow = getFertileWindow();
  const ovulationDate = getOvulationDate();

  const getPhaseColor = (phase) => {
    switch (phase) {
      case 'menstruation': return colors.menstruation;
      case 'follicular': return colors.follicular;
      case 'ovulation': return colors.ovulation;
      case 'luteal': return colors.luteal;
      default: return colors.primary;
    }
  };

  const getPhaseIcon = (phase) => {
    switch (phase) {
      case 'menstruation': return icons.menstruation;
      case 'follicular': return icons.follicular;
      case 'ovulation': return icons.ovulation;
      case 'luteal': return icons.luteal;
      default: return icons.period;
    }
  };

  const getPhaseName = (phase) => {
    switch (phase) {
      case 'menstruation': return 'Menstruation';
      case 'follicular': return 'Follicular';
      case 'ovulation': return 'Ovulation';
      case 'luteal': return 'Luteal';
      default: return 'Unknown';
    }
  };

  const handleFlowSelection = (flow) => {
    setSelectedFlow(flow);
    updateTodayData({ flow });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.header}
        >
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.greeting}>Hello, {profile.name || 'there'}! 👋</Text>
            <View style={styles.cycleInfo}>
              <Text style={styles.cycleDay}>Day {cycleDay || '--'}</Text>
              <Text style={styles.cycleText}>of your cycle</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Current Phase Card */}
          <View style={styles.phaseCard}>
            <View style={[styles.phaseIconContainer, { backgroundColor: getPhaseColor(currentPhase) + '20' }]}>
              <Text style={styles.phaseIcon}>{getPhaseIcon(currentPhase)}</Text>
            </View>
            <View style={styles.phaseInfo}>
              <Text style={styles.phaseLabel}>Current Phase</Text>
              <Text style={[styles.phaseName, { color: getPhaseColor(currentPhase) }]}>
                {getPhaseName(currentPhase)}
              </Text>
            </View>
          </View>

          {/* Next Period Countdown */}
          <View style={styles.countdownCard}>
            <Text style={styles.countdownIcon}>{icons.period}</Text>
            <View style={styles.countdownInfo}>
              <Text style={styles.countdownLabel}>Next Period</Text>
              <Text style={styles.countdownValue}>
                {daysUntilPeriod > 0 ? `in ${daysUntilPeriod} days` : 
                 daysUntilPeriod === 0 ? 'Today' : 'Overdue'}
              </Text>
              {nextPeriod && (
                <Text style={styles.countdownDate}>{nextPeriod}</Text>
              )}
            </View>
          </View>

          {/* Fertile Window */}
          {fertileWindow && (
            <View style={styles.fertileCard}>
              <Text style={styles.fertileIcon}>{icons.fertility}</Text>
              <View style={styles.fertileInfo}>
                <Text style={styles.fertileLabel}>Fertile Window</Text>
                <Text style={styles.fertileValue}>
                  {fertileWindow.start} - {fertileWindow.end}
                </Text>
                <Text style={styles.fertileOvulation}>
                  Ovulation: {ovulationDate}
                </Text>
              </View>
            </View>
          )}

          {/* Log Period Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Log Today's Flow</Text>
            <View style={styles.flowOptions}>
              <TouchableOpacity
                style={[styles.flowOption, selectedFlow === 'spotting' && styles.flowOptionSelected]}
                onPress={() => handleFlowSelection('spotting')}
              >
                <Text style={styles.flowIcon}>{icons.spotting}</Text>
                <Text style={styles.flowText}>Spotting</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.flowOption, selectedFlow === 'light' && styles.flowOptionSelected]}
                onPress={() => handleFlowSelection('light')}
              >
                <Text style={styles.flowIcon}>{icons.light}</Text>
                <Text style={styles.flowText}>Light</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.flowOption, selectedFlow === 'medium' && styles.flowOptionSelected]}
                onPress={() => handleFlowSelection('medium')}
              >
                <Text style={styles.flowIcon}>{icons.medium}</Text>
                <Text style={styles.flowText}>Medium</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.flowOption, selectedFlow === 'heavy' && styles.flowOptionSelected]}
                onPress={() => handleFlowSelection('heavy')}
              >
                <Text style={styles.flowIcon}>{icons.heavy}</Text>
                <Text style={styles.flowText}>Heavy</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Log</Text>
            <View style={styles.quickActions}>
              <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate('Calendar')}>
                <View style={[styles.quickIconContainer, { backgroundColor: colors.menstruation + '20' }]}>
                  <Text style={styles.quickIcon}>{icons.symptoms}</Text>
                </View>
                <Text style={styles.quickText}>Symptoms</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate('Calendar')}>
                <View style={[styles.quickIconContainer, { backgroundColor: colors.ovulation + '20' }]}>
                  <Text style={styles.quickIcon}>{icons.mood}</Text>
                </View>
                <Text style={styles.quickText}>Mood</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate('Calendar')}>
                <View style={[styles.quickIconContainer, { backgroundColor: colors.info + '20' }]}>
                  <Text style={styles.quickIcon}>{icons.temperature}</Text>
                </View>
                <Text style={styles.quickText}>Temp</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.quickAction} onPress={() => navigation.navigate('Calendar')}>
                <View style={[styles.quickIconContainer, { backgroundColor: colors.success + '20' }]}>
                  <Text style={styles.quickIcon}>{icons.sexProtected}</Text>
                </View>
                <Text style={styles.quickText}>Activity</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Daily Insight */}
          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <Text style={styles.insightIcon}>{icons.tip}</Text>
              <Text style={styles.insightTitle}>Daily Insight</Text>
            </View>
            <Text style={styles.insightText}>
              {currentPhase === 'menstruation' && 'Rest and take care of yourself. Stay hydrated and consider light exercise like walking or yoga.'}
              {currentPhase === 'follicular' && 'Your energy is rising! Great time for social activities and trying new things.'}
              {currentPhase === 'ovulation' && 'Peak fertility window. You may feel more confident and energetic.'}
              {currentPhase === 'luteal' && 'Focus on self-care and stress management. Prepare for your next cycle.'}
              {!currentPhase && 'Start tracking your cycle to get personalized insights.'}
            </Text>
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
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
  },
  greeting: {
    fontSize: fontSize.lg,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: spacing.md,
  },
  cycleInfo: {
    alignItems: 'center',
  },
  cycleDay: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
  },
  cycleText: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  phaseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  phaseIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  phaseIcon: {
    fontSize: 32,
  },
  phaseInfo: {
    flex: 1,
  },
  phaseLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  phaseName: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
  },
  countdownCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  countdownIcon: {
    fontSize: 40,
    marginRight: spacing.md,
  },
  countdownInfo: {
    flex: 1,
  },
  countdownLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  countdownValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  countdownDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  fertileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.ovulation + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.ovulation + '30',
  },
  fertileIcon: {
    fontSize: 40,
    marginRight: spacing.md,
  },
  fertileInfo: {
    flex: 1,
  },
  fertileLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  fertileValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.ovulation,
    marginBottom: spacing.xs,
  },
  fertileOvulation: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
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
  flowOptions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  flowOption: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
  },
  flowOptionSelected: {
    borderColor: colors.menstruation,
    backgroundColor: colors.menstruation + '10',
  },
  flowIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  flowText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
  },
  quickIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  quickIcon: {
    fontSize: 24,
  },
  quickText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  insightCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  insightIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  insightTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  insightText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});

export default HomeScreen;
