import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useSleepStore } from '../store/sleepStore';
import TextIcon from '../components/TextIcon';

const HomeScreen = ({ navigation }) => {
  const { 
    isTracking, 
    currentSession, 
    sessions, 
    sleepGoal, 
    getAverageSleepDuration, 
    getSleepQualityAverage,
    startSleepTracking,
    stopSleepTracking,
  } = useSleepStore();

  const recentSession = sessions[0];
  const avgDuration = getAverageSleepDuration();
  const avgQuality = getSleepQualityAverage();

  // Animation values
  const headerAnim = useRef(new Animated.Value(0)).current;
  const statsAnim = useRef(new Animated.Value(0)).current;
  const actionAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Header animation
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Stats animation with delay
    Animated.timing(statsAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    // Action animation with delay
    Animated.timing(actionAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const formatDuration = (hours) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  };

  const getQualityIcon = (quality) => {
    const qualityMap = {
      excellent: icons.excellent,
      good: icons.good,
      fair: icons.fair,
      poor: icons.poor,
      veryPoor: icons.veryPoor,
    };
    return qualityMap[quality] || icons.fair;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[
            styles.headerContent,
            {
              opacity: headerAnim,
              transform: [{ translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-30, 0]
              }) }]
            }
          ]}>
            <Text style={styles.greeting}>Good evening!</Text>
            <Text style={styles.subGreeting}>Ready for a restful sleep?</Text>
            
            {/* Quick Stats */}
            <Animated.View style={[
              styles.quickStats,
              {
                opacity: statsAnim,
                transform: [{ scale: statsAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.9, 1]
                }) }]
              }
            ]}>
              <View style={styles.quickStat}>
                <Text style={styles.quickStatValue}>{formatDuration(avgDuration)}</Text>
                <Text style={styles.quickStatLabel}>Avg Sleep</Text>
              </View>
              <View style={styles.quickStat}>
                <TextIcon name={getQualityIcon(recentSession?.quality)} size={24} color="#FFFFFF" />
                <Text style={styles.quickStatLabel}>Last Night</Text>
              </View>
              <View style={styles.quickStat}>
                <Text style={styles.quickStatValue}>{sleepGoal}h</Text>
                <Text style={styles.quickStatLabel}>Goal</Text>
              </View>
            </Animated.View>
          </Animated.View>
        </LinearGradient>

        {/* Sleep Tracking Action */}
        <Animated.View style={[
          styles.section,
          {
            opacity: actionAnim,
            transform: [{ translateY: actionAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <TouchableOpacity
            style={[
              styles.trackButton,
              isTracking && styles.trackButtonActive
            ]}
            onPress={isTracking ? stopSleepTracking : startSleepTracking}
          >
            <TextIcon 
              name={isTracking ? icons.stop : icons.moon} 
              size={32} 
              color={isTracking ? colors.textPrimary : colors.textLight} 
            />
            <Text style={[
              styles.trackButtonText,
              isTracking && styles.trackButtonTextActive
            ]}>
              {isTracking ? 'Stop Tracking' : 'Start Sleep Tracking'}
            </Text>
            {isTracking && (
              <Text style={styles.trackingTime}>
                Tracking since {new Date(currentSession.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </Text>
            )}
          </TouchableOpacity>
        </Animated.View>

        {/* Recent Sleep */}
        {recentSession && (
          <Animated.View style={[
            styles.section,
            {
              opacity: actionAnim,
              transform: [{ translateY: actionAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [30, 0]
              }) }]
            }
          ]}>
            <Text style={styles.sectionTitle}>Last Night's Sleep</Text>
            <View style={styles.sleepCard}>
              <View style={styles.sleepHeader}>
                <View>
                  <Text style={styles.sleepDuration}>{formatDuration(recentSession.duration)}</Text>
                  <Text style={styles.sleepDate}>
                    {new Date(recentSession.startTime).toLocaleDateString()}
                  </Text>
                </View>
                <TextIcon name={getQualityIcon(recentSession.quality)} size={40} color={colors.primary} />
              </View>
              
              {/* Sleep Stages */}
              <View style={styles.stagesContainer}>
                <Text style={styles.stagesTitle}>Sleep Stages</Text>
                <View style={styles.stages}>
                  <View style={styles.stage}>
                    <TextIcon name={icons.deepSleep} size={20} color={colors.deepSleep} />
                    <Text style={styles.stageLabel}>Deep</Text>
                    <Text style={styles.stageValue}>{recentSession.stages.deep}m</Text>
                  </View>
                  <View style={styles.stage}>
                    <TextIcon name={icons.lightSleep} size={20} color={colors.lightSleep} />
                    <Text style={styles.stageLabel}>Light</Text>
                    <Text style={styles.stageValue}>{recentSession.stages.light}m</Text>
                  </View>
                  <View style={styles.stage}>
                    <TextIcon name={icons.remSleep} size={20} color={colors.remSleep} />
                    <Text style={styles.stageLabel}>REM</Text>
                    <Text style={styles.stageValue}>{recentSession.stages.rem}m</Text>
                  </View>
                  <View style={styles.stage}>
                    <TextIcon name={icons.awake} size={20} color={colors.awake} />
                    <Text style={styles.stageLabel}>Awake</Text>
                    <Text style={styles.stageValue}>{recentSession.stages.awake}m</Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>
        )}

        {/* Quick Actions */}
        <Animated.View style={[
          styles.section,
          {
            opacity: actionAnim,
            transform: [{ translateY: actionAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('Sounds')}
            >
              <TextIcon name={icons.sounds} size={24} color={colors.primary} />
              <Text style={styles.quickActionText}>Sleep Sounds</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('Analysis')}
            >
              <TextIcon name={icons.analysis} size={24} color={colors.primary} />
              <Text style={styles.quickActionText}>Analysis</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('Tips')}
            >
              <TextIcon name={icons.tips} size={24} color={colors.primary} />
              <Text style={styles.quickActionText}>Sleep Tips</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContent: {
    padding: spacing.lg,
  },
  greeting: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  subGreeting: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  quickStat: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
  },
  quickStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  quickStatLabel: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  trackButton: {
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadowLarge,
  },
  trackButtonActive: {
    backgroundColor: colors.error,
  },
  trackButtonText: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textLight,
    marginTop: spacing.sm,
  },
  trackButtonTextActive: {
    color: colors.textPrimary,
  },
  trackingTime: {
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  sleepCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  sleepHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sleepDuration: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sleepDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  stagesContainer: {
    marginTop: spacing.md,
  },
  stagesTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  stages: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stage: {
    flex: 1,
    alignItems: 'center',
  },
  stageLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  stageValue: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  quickAction: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  quickActionText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
});

export default HomeScreen;
