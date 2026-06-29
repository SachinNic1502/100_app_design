import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWeightStore, getIdealWeightRange } from '../store/weightStore';

const GoalsScreen = ({ navigation }) => {
  const { 
    profile, 
    goal, 
    updateGoal, 
    updateProfile,
    getCurrentWeight,
    getGoalProgress 
  } = useWeightStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [editMode, setEditMode] = useState(false);
  const [tempGoal, setTempGoal] = useState({ ...goal });
  const [tempProfile, setTempProfile] = useState({ ...profile });
  
  useEffect(() => {
    setTempGoal({ ...goal });
    setTempProfile({ ...profile });
  }, [goal, profile]);
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const currentWeight = getCurrentWeight();
  const progress = getGoalProgress();
  const idealRange = getIdealWeightRange(profile.height);
  
  const handleSaveGoal = () => {
    if (!tempGoal.targetWeight || tempGoal.targetWeight <= 0) {
      Alert.alert('Error', 'Please enter a valid target weight');
      return;
    }
    
    if (!tempGoal.weeklyGoal || tempGoal.weeklyGoal <= 0) {
      Alert.alert('Error', 'Please enter a valid weekly goal');
      return;
    }
    
    updateGoal(tempGoal);
    updateProfile(tempProfile);
    setEditMode(false);
    Alert.alert('Success', 'Goals updated successfully!');
  };
  
  const handleCancelEdit = () => {
    setTempGoal({ ...goal });
    setTempProfile({ ...profile });
    setEditMode(false);
  };
  
  const calculateTimeToGoal = () => {
    const weightToLose = Math.abs(currentWeight - tempGoal.targetWeight);
    const weeksNeeded = weightToLose / tempGoal.weeklyGoal;
    return Math.ceil(weeksNeeded);
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };
  
  const getGoalType = () => {
    if (tempGoal.targetWeight < currentWeight) return 'lose';
    if (tempGoal.targetWeight > currentWeight) return 'gain';
    return 'maintain';
  };
  
  const goalType = getGoalType();
  const timeToGoal = calculateTimeToGoal();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Goals</Text>
            <Text style={styles.subtitle}>Set and track your weight goals</Text>
            <TouchableOpacity 
              style={styles.editBtn}
              onPress={() => setEditMode(!editMode)}
            >
              <Text style={styles.editBtnText}>
                {editMode ? 'Cancel' : 'Edit Goals'}
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Current Status */}
          <View style={styles.statusSection}>
            <Text style={styles.sectionTitle}>Current Status</Text>
            <View style={styles.statusCard}>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Current Weight</Text>
                <Text style={styles.statusValue}>{currentWeight} kg</Text>
              </View>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Target Weight</Text>
                <Text style={styles.statusValue}>{tempGoal.targetWeight} kg</Text>
              </View>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Goal Type</Text>
                <View style={styles.goalTypeBadge}>
                  <Text style={styles.goalTypeText}>
                    {goalType === 'lose' ? '📉 Lose Weight' : 
                     goalType === 'gain' ? '📈 Gain Weight' : 
                     '➡️ Maintain Weight'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          
          {/* Goal Settings */}
          <View style={styles.goalSection}>
            <Text style={styles.sectionTitle}>Goal Settings</Text>
            <View style={styles.goalCard}>
              {editMode ? (
                <>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Target Weight (kg)</Text>
                    <TextInput
                      style={styles.input}
                      value={tempGoal.targetWeight.toString()}
                      onChangeText={(value) => setTempGoal(prev => ({ 
                        ...prev, 
                        targetWeight: parseFloat(value) || 0 
                      }))}
                      keyboardType="numeric"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Weekly Goal (kg)</Text>
                    <TextInput
                      style={styles.input}
                      value={tempGoal.weeklyGoal.toString()}
                      onChangeText={(value) => setTempGoal(prev => ({ 
                        ...prev, 
                        weeklyGoal: parseFloat(value) || 0 
                      }))}
                      keyboardType="numeric"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Target Date</Text>
                    <TextInput
                      style={styles.input}
                      value={formatDate(tempGoal.targetDate)}
                      editable={false}
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Height (cm)</Text>
                    <TextInput
                      style={styles.input}
                      value={tempProfile.height.toString()}
                      onChangeText={(value) => setTempProfile(prev => ({ 
                        ...prev, 
                        height: parseInt(value) || 0 
                      }))}
                      keyboardType="numeric"
                    />
                  </View>
                  
                  <View style={styles.formActions}>
                    <TouchableOpacity 
                      style={[styles.formBtn, styles.cancelBtn]}
                      onPress={handleCancelEdit}
                    >
                      <Text style={styles.cancelBtnText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[styles.formBtn, styles.saveBtn]}
                      onPress={handleSaveGoal}
                    >
                      <Text style={styles.saveBtnText}>Save Goals</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <View style={styles.goalDisplay}>
                  <View style={styles.goalItem}>
                    <Text style={styles.goalLabel}>Target Weight</Text>
                    <Text style={styles.goalValue}>{tempGoal.targetWeight} kg</Text>
                  </View>
                  <View style={styles.goalItem}>
                    <Text style={styles.goalLabel}>Weekly Goal</Text>
                    <Text style={styles.goalValue}>{tempGoal.weeklyGoal} kg/week</Text>
                  </View>
                  <View style={styles.goalItem}>
                    <Text style={styles.goalLabel}>Target Date</Text>
                    <Text style={styles.goalValue}>{formatDate(tempGoal.targetDate)}</Text>
                  </View>
                  <View style={styles.goalItem}>
                    <Text style={styles.goalLabel}>Height</Text>
                    <Text style={styles.goalValue}>{tempProfile.height} cm</Text>
                  </View>
                </View>
              )}
            </View>
          </View>
          
          {/* Progress Overview */}
          <View style={styles.progressSection}>
            <Text style={styles.sectionTitle}>Progress Overview</Text>
            <View style={styles.progressCard}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressTitle}>Goal Progress</Text>
                <Text style={styles.progressPercentage}>{progress.percentage.toFixed(0)}%</Text>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[styles.progressFill, { width: `${Math.min(progress.percentage, 100)}%` }]}
                />
              </View>
              <View style={styles.progressStats}>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatLabel}>Lost</Text>
                  <Text style={styles.progressStatValue}>{progress.lost.toFixed(1)} kg</Text>
                </View>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatLabel}>Remaining</Text>
                  <Text style={styles.progressStatValue}>{progress.remaining.toFixed(1)} kg</Text>
                </View>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatLabel}>Est. Time</Text>
                  <Text style={styles.progressStatValue}>{timeToGoal} weeks</Text>
                </View>
              </View>
            </View>
          </View>
          
          {/* Healthy Weight Range */}
          <View style={styles.rangeSection}>
            <Text style={styles.sectionTitle}>Healthy Weight Range</Text>
            <View style={styles.rangeCard}>
              <Text style={styles.rangeTitle}>For your height ({profile.height} cm)</Text>
              <View style={styles.rangeDisplay}>
                <Text style={styles.rangeValue}>{idealRange.min} - {idealRange.max} kg</Text>
                <Text style={styles.rangeLabel}>Normal BMI Range</Text>
              </View>
              <View style={styles.rangeIndicator}>
                <View style={styles.rangeBar}>
                  <View style={[styles.rangeSegment, { backgroundColor: colors.error }]} />
                  <View style={[styles.rangeSegment, { backgroundColor: colors.warning }]} />
                  <View style={[styles.rangeSegment, { backgroundColor: colors.success, flex: 2 }]} />
                  <View style={[styles.rangeSegment, { backgroundColor: colors.warning }]} />
                  <View style={[styles.rangeSegment, { backgroundColor: colors.error }]} />
                </View>
                <View style={[
                  styles.rangePointer, 
                  { 
                    left: `${Math.max(0, Math.min(100, ((currentWeight - idealRange.min) / (idealRange.max - idealRange.min)) * 100))}%` 
                  }
                ]} />
              </View>
              <Text style={styles.rangeNote}>
                {currentWeight < idealRange.min ? 'Below healthy range' :
                 currentWeight > idealRange.max ? 'Above healthy range' :
                 'Within healthy range'}
              </Text>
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
  editBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  editBtnText: {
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
  statusSection: {
    marginBottom: spacing.xl,
  },
  statusCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  statusLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  statusValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  goalTypeBadge: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  goalTypeText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.primary,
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
  inputGroup: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    backgroundColor: colors.background,
  },
  formActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  formBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: colors.borderLight,
  },
  cancelBtnText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  saveBtn: {
    backgroundColor: colors.primary,
  },
  saveBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  goalDisplay: {
    gap: spacing.md,
  },
  goalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  goalLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  goalValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  progressSection: {
    marginBottom: spacing.xl,
  },
  progressCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  progressPercentage: {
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
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressStat: {
    alignItems: 'center',
    flex: 1,
  },
  progressStatLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  progressStatValue: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  rangeSection: {
    marginBottom: spacing.xl,
  },
  rangeCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  rangeTitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  rangeDisplay: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  rangeValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  rangeLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  rangeIndicator: {
    position: 'relative',
    marginBottom: spacing.md,
  },
  rangeBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  rangeSegment: {
    flex: 1,
  },
  rangePointer: {
    position: 'absolute',
    top: -4,
    width: 16,
    height: 16,
    backgroundColor: colors.primary,
    borderRadius: 8,
    transform: [{ translateX: -8 }],
  },
  rangeNote: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default GoalsScreen;
