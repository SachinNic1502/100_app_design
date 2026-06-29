import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWeightStore, BMI_CATEGORIES } from '../store/weightStore';

const HomeScreen = ({ navigation }) => {
  const { 
    profile, 
    goal, 
    weights, 
    getCurrentWeight, 
    getBMI, 
    getBMICategory, 
    getGoalProgress,
    getWeightChange,
    getWeeklyAverage,
    addWeight 
  } = useWeightStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const currentWeight = getCurrentWeight();
  const bmi = getBMI();
  const bmiCategory = getBMICategory();
  const progress = getGoalProgress();
  const weeklyChange = getWeightChange(7);
  
  const handleQuickAdd = () => {
    Alert.prompt(
      'Add Weight',
      'Enter your current weight (kg)',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Add', 
          onPress: (weight) => {
            if (weight && !isNaN(weight)) {
              addWeight(weight, 'Quick add');
              setShowQuickAdd(false);
            }
          }
        },
      ],
      'plain-text',
      currentWeight.toString()
    );
  };
  
  const getWeightTrendIcon = () => {
    if (weeklyChange < -0.1) return icons.weightDown;
    if (weeklyChange > 0.1) return icons.weightUp;
    return '➡️';
  };
  
  const getWeightTrendColor = () => {
    if (weeklyChange < -0.1) return colors.success;
    if (weeklyChange > 0.1) return colors.error;
    return colors.textSecondary;
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>WeightWatch</Text>
            <Text style={styles.subtitle}>Track your weight journey</Text>
            <TouchableOpacity 
              style={styles.quickAddBtn}
              onPress={handleQuickAdd}
            >
              <Text style={styles.quickAddBtnText}>+ Quick Add</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Current Stats */}
          <View style={styles.statsSection}>
            <View style={styles.currentWeightCard}>
              <View style={styles.weightHeader}>
                <Text style={styles.weightLabel}>Current Weight</Text>
                <Text style={styles.weightValue}>{currentWeight} kg</Text>
              </View>
              <View style={styles.weightTrend}>
                <Text style={styles.trendIcon}>{getWeightTrendIcon()}</Text>
                <Text style={[styles.trendText, { color: getWeightTrendColor() }]}>
                  {weeklyChange > 0 ? '+' : ''}{weeklyChange.toFixed(1)} kg this week
                </Text>
              </View>
            </View>
            
            <View style={styles.bmiCard}>
              <Text style={styles.bmiLabel}>BMI</Text>
              <Text style={styles.bmiValue}>{bmi.toFixed(1)}</Text>
              <View style={[styles.bmiCategory, { backgroundColor: bmiCategory.color + '20' }]}>
                <Text style={[styles.bmiCategoryText, { color: bmiCategory.color }]}>
                  {bmiCategory.label}
                </Text>
              </View>
            </View>
          </View>
          
          {/* Goal Progress */}
          <View style={styles.goalSection}>
            <Text style={styles.sectionTitle}>Goal Progress</Text>
            <View style={styles.goalCard}>
              <View style={styles.goalHeader}>
                <Text style={styles.goalTarget}>Target: {goal.targetWeight} kg</Text>
                <Text style={styles.goalPercentage}>{progress.percentage.toFixed(0)}%</Text>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[styles.progressFill, { width: `${Math.min(progress.percentage, 100)}%` }]}
                />
              </View>
              <View style={styles.goalStats}>
                <View style={styles.goalStat}>
                  <Text style={styles.goalStatLabel}>Lost</Text>
                  <Text style={styles.goalStatValue}>{progress.lost.toFixed(1)} kg</Text>
                </View>
                <View style={styles.goalStat}>
                  <Text style={styles.goalStatLabel}>Remaining</Text>
                  <Text style={styles.goalStatValue}>{progress.remaining.toFixed(1)} kg</Text>
                </View>
              </View>
            </View>
          </View>
          
          {/* Quick Actions */}
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionGrid}>
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Weight')}
              >
                <Text style={styles.actionIcon}>{icons.weight}</Text>
                <Text style={styles.actionTitle}>Weight Log</Text>
                <Text style={styles.actionSubtitle}>{weights.length} records</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Goals')}
              >
                <Text style={styles.actionIcon}>{icons.goals}</Text>
                <Text style={styles.actionTitle}>Goals</Text>
                <Text style={styles.actionSubtitle}>Target {goal.targetWeight} kg</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Progress')}
              >
                <Text style={styles.actionIcon}>{icons.progress}</Text>
                <Text style={styles.actionTitle}>Progress</Text>
                <Text style={styles.actionSubtitle}>View trends</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => navigation.navigate('Profile')}
              >
                <Text style={styles.actionIcon}>{icons.settings}</Text>
                <Text style={styles.actionTitle}>Profile</Text>
                <Text style={styles.actionSubtitle}>{profile.height} cm</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Recent Entries */}
          {weights.length > 0 && (
            <View style={styles.recentSection}>
              <Text style={styles.sectionTitle}>Recent Entries</Text>
              {weights.slice(0, 3).map((weight) => (
                <View key={weight.id} style={styles.recentItem}>
                  <View style={styles.recentInfo}>
                    <Text style={styles.recentWeight}>{weight.weight} kg</Text>
                    <Text style={styles.recentDate}>
                      {new Date(weight.date).toLocaleDateString()}
                    </Text>
                  </View>
                  {weight.note && (
                    <Text style={styles.recentNote}>{weight.note}</Text>
                  )}
                </View>
              ))}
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
  quickAddBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  quickAddBtnText: {
    color: colors.textLight,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  statsSection: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  currentWeightCard: {
    flex: 2,
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  weightHeader: {
    marginBottom: spacing.sm,
  },
  weightLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  weightValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  weightTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  trendIcon: {
    fontSize: 16,
  },
  trendText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  bmiCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  bmiLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  bmiValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  bmiCategory: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  bmiCategoryText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  goalSection: {
    marginBottom: spacing.xl,
  },
  goalCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  goalTarget: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  goalPercentage: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
    marginBottom: spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  goalStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  goalStat: {
    alignItems: 'center',
  },
  goalStatLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  goalStatValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  actionsSection: {
    marginBottom: spacing.xl,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  actionTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  actionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  recentSection: {
    marginBottom: spacing.xl,
  },
  recentItem: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...layout.shadow,
  },
  recentInfo: {
    flex: 1,
  },
  recentWeight: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  recentDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  recentNote: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
});

export default HomeScreen;
