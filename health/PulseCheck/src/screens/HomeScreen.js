import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useVitalsStore } from '../store/vitalsStore';
import TextIcon from '../components/TextIcon';

const HomeScreen = () => {
  const { 
    currentHeartRate, 
    isMonitoring, 
    startMonitoring, 
    stopMonitoring,
    getHeartRateZone,
    getHeartRateStats,
    simulateReading,
    calculateMaxHeartRate,
    age,
  } = useVitalsStore();
  
  const [pulseAnim] = useState(new Animated.Value(1));
  const stats = getHeartRateStats();
  const zone = getHeartRateZone(currentHeartRate);
  
  // Pulse animation
  useEffect(() => {
    if (isMonitoring) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 60000 / currentHeartRate / 2,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 60000 / currentHeartRate / 2,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    }
  }, [isMonitoring, currentHeartRate]);
  
  // Auto-update heart rate when monitoring
  useEffect(() => {
    let interval;
    if (isMonitoring) {
      interval = setInterval(() => {
        simulateReading();
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isMonitoring]);
  
  const toggleMonitoring = () => {
    if (isMonitoring) {
      stopMonitoring();
    } else {
      startMonitoring();
      calculateMaxHeartRate();
    }
  };
  
  const getZoneIcon = () => {
    switch (zone.label) {
      case 'Resting': return icons.resting;
      case 'Fat Burn': return icons.fatBurn;
      case 'Cardio': return icons.cardio;
      case 'Peak': return icons.peak;
      default: return icons.heart;
    }
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>PulseCheck</Text>
            <Text style={styles.subtitle}>Heart Rate Monitor</Text>
          </View>
        </LinearGradient>
        
        {/* Heart Rate Display */}
        <View style={styles.hrSection}>
          <View style={styles.hrCard}>
            <Animated.View 
              style={[
                styles.heartIconContainer,
                { transform: [{ scale: pulseAnim }] }
              ]}
            >
              <Text style={styles.heartIcon}>{icons.heartbeat}</Text>
            </Animated.View>
            
            <View style={styles.hrValueContainer}>
              <Text style={styles.hrValue}>{currentHeartRate}</Text>
              <Text style={styles.hrUnit}>BPM</Text>
            </View>
            
            <View style={[styles.zoneBadge, { backgroundColor: zone.color + '20' }]}>
              <Text style={[styles.zoneText, { color: zone.color }]}>
                {getZoneIcon()} {zone.label} Zone
              </Text>
            </View>
          </View>
        </View>
        
        {/* Monitor Button */}
        <TouchableOpacity 
          style={[styles.monitorBtn, isMonitoring && styles.monitorBtnActive]}
          onPress={toggleMonitoring}
        >
          <TextIcon 
            name={isMonitoring ? icons.close : icons.heart} 
            size={24} 
            color={isMonitoring ? colors.error : colors.primary} 
          />
          <Text style={[styles.monitorBtnText, isMonitoring && styles.monitorBtnTextActive]}>
            {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
          </Text>
        </TouchableOpacity>
        
        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Today's Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <TextIcon name={icons.chart} size={24} color={colors.primary} />
              <Text style={styles.statValue}>{stats.avg || '--'}</Text>
              <Text style={styles.statLabel}>Avg BPM</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.stats} size={24} color={colors.secondary} />
              <Text style={styles.statValue}>{stats.min || '--'}</Text>
              <Text style={styles.statLabel}>Min BPM</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.fire} size={24} color={colors.warning} />
              <Text style={styles.statValue}>{stats.max || '--'}</Text>
              <Text style={styles.statLabel}>Max BPM</Text>
            </View>
            <View style={styles.statCard}>
              <TextIcon name={icons.resting} size={24} color={colors.zoneResting} />
              <Text style={styles.statValue}>{stats.resting || '--'}</Text>
              <Text style={styles.statLabel}>Resting</Text>
            </View>
          </View>
        </View>
        
        {/* Recovery Score */}
        <View style={styles.recoverySection}>
          <Text style={styles.sectionTitle}>Recovery Score</Text>
          <View style={styles.recoveryCard}>
            <View style={styles.recoveryHeader}>
              <TextIcon name={icons.health} size={28} color={colors.success} />
              <Text style={styles.recoveryValue}>{stats.recovery}%</Text>
            </View>
            <View style={styles.recoveryBar}>
              <View 
                style={[
                  styles.recoveryFill, 
                  { width: `${stats.recovery}%`, backgroundColor: stats.recovery > 70 ? colors.success : stats.recovery > 40 ? colors.warning : colors.error }
                ]} 
              />
            </View>
            <Text style={styles.recoveryText}>
              {stats.recovery > 70 ? 'Excellent recovery! Your heart is well-rested.' :
               stats.recovery > 40 ? 'Moderate recovery. Consider more rest.' :
               'Low recovery. Prioritize rest and recovery.'}
            </Text>
          </View>
        </View>
        
        {/* Age Info */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <TextIcon name={icons.info} size={20} color={colors.info} />
            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>Your Max HR: {220 - age} BPM</Text>
              <Text style={styles.infoSubtitle}>Based on age {age}</Text>
            </View>
          </View>
        </View>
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
  hrSection: {
    padding: spacing.lg,
    marginTop: -20,
  },
  hrCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xxl,
    alignItems: 'center',
    ...layout.shadow,
  },
  heartIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  heartIcon: {
    fontSize: 40,
  },
  hrValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: spacing.md,
  },
  hrValue: {
    fontSize: 72,
    fontWeight: 'bold',
    color: colors.primary,
  },
  hrUnit: {
    fontSize: fontSize.xl,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  zoneBadge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  zoneText: {
    fontSize: fontSize.base,
    fontWeight: '600',
  },
  monitorBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    gap: spacing.sm,
    ...layout.shadow,
  },
  monitorBtnActive: {
    backgroundColor: colors.error + '15',
  },
  monitorBtnText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.primary,
  },
  monitorBtnTextActive: {
    color: colors.error,
  },
  statsSection: {
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  statValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  recoverySection: {
    paddingHorizontal: spacing.lg,
  },
  recoveryCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  recoveryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  recoveryValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  recoveryBar: {
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
    marginBottom: spacing.md,
  },
  recoveryFill: {
    height: 8,
    borderRadius: 4,
  },
  recoveryText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  infoSection: {
    padding: spacing.lg,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.info + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    gap: spacing.md,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  infoSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});

export default HomeScreen;
