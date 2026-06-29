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
  Picker,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWeightStore, getIdealWeightRange } from '../store/weightStore';

const ProfileScreen = ({ navigation }) => {
  const { 
    profile, 
    updateProfile,
    getCurrentWeight,
    getBMI,
    getBMICategory 
  } = useWeightStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [editMode, setEditMode] = useState(false);
  const [tempProfile, setTempProfile] = useState({ ...profile });
  
  useEffect(() => {
    setTempProfile({ ...profile });
  }, [profile]);
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const currentWeight = getCurrentWeight();
  const bmi = getBMI();
  const bmiCategory = getBMICategory(bmi);
  const idealRange = getIdealWeightRange(profile.height);
  
  const handleSaveProfile = () => {
    if (!tempProfile.name || tempProfile.name.trim() === '') {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    
    if (!tempProfile.age || tempProfile.age < 1 || tempProfile.age > 120) {
      Alert.alert('Error', 'Please enter a valid age');
      return;
    }
    
    if (!tempProfile.height || tempProfile.height < 100 || tempProfile.height > 250) {
      Alert.alert('Error', 'Please enter a valid height (100-250 cm)');
      return;
    }
    
    updateProfile(tempProfile);
    setEditMode(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };
  
  const handleCancelEdit = () => {
    setTempProfile({ ...profile });
    setEditMode(false);
  };
  
  const activityLevels = [
    { value: 'sedentary', label: 'Sedentary', description: 'Little or no exercise' },
    { value: 'light', label: 'Lightly Active', description: 'Light exercise 1-3 days/week' },
    { value: 'moderate', label: 'Moderately Active', description: 'Moderate exercise 3-5 days/week' },
    { value: 'active', label: 'Very Active', description: 'Hard exercise 6-7 days/week' },
    { value: 'extra', label: 'Extra Active', description: 'Very hard exercise & physical job' },
  ];
  
  const getActivityLevelLabel = (value) => {
    const level = activityLevels.find(l => l.value === value);
    return level ? level.label : value;
  };
  
  const getHealthInsights = () => {
    const insights = [];
    
    // BMI Category Insight
    insights.push({
      type: 'bmi',
      title: 'BMI Status',
      value: bmiCategory.label,
      color: bmiCategory.color,
      icon: bmiCategory.key === 'underweight' ? icons.underweight :
            bmiCategory.key === 'normal' ? icons.normal :
            bmiCategory.key === 'overweight' ? icons.overweight :
            icons.obese,
    });
    
    // Weight Range Insight
    const weightStatus = currentWeight < idealRange.min ? 'below' :
                        currentWeight > idealRange.max ? 'above' : 'within';
    insights.push({
      type: 'range',
      title: 'Healthy Range',
      value: `${weightStatus === 'within' ? 'Within' : weightStatus.charAt(0).toUpperCase() + weightStatus.slice(1)} healthy range`,
      color: weightStatus === 'within' ? colors.success : colors.warning,
      icon: weightStatus === 'within' ? icons.check : icons.warning,
    });
    
    // Age-related insight
    insights.push({
      type: 'age',
      title: 'Age Group',
      value: profile.age < 30 ? 'Young Adult' :
             profile.age < 50 ? 'Adult' :
             profile.age < 65 ? 'Middle Age' : 'Senior',
      color: colors.info,
      icon: icons.star,
    });
    
    return insights;
  };
  
  const healthInsights = getHealthInsights();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subtitle}>Manage your personal information</Text>
            <TouchableOpacity 
              style={styles.editBtn}
              onPress={() => setEditMode(!editMode)}
            >
              <Text style={styles.editBtnText}>
                {editMode ? 'Cancel' : 'Edit Profile'}
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Profile Overview */}
          <View style={styles.profileSection}>
            <Text style={styles.sectionTitle}>Profile Overview</Text>
            <View style={styles.profileCard}>
              {editMode ? (
                <>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Name</Text>
                    <TextInput
                      style={styles.input}
                      value={tempProfile.name}
                      onChangeText={(value) => setTempProfile(prev => ({ ...prev, name: value }))}
                      placeholder="Enter your name"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Age</Text>
                    <TextInput
                      style={styles.input}
                      value={tempProfile.age.toString()}
                      onChangeText={(value) => setTempProfile(prev => ({ 
                        ...prev, 
                        age: parseInt(value) || 0 
                      }))}
                      keyboardType="numeric"
                      placeholder="Enter your age"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Gender</Text>
                    <View style={styles.genderSelector}>
                      {['male', 'female'].map((gender) => (
                        <TouchableOpacity
                          key={gender}
                          style={[
                            styles.genderBtn,
                            tempProfile.gender === gender && styles.genderBtnActive,
                          ]}
                          onPress={() => setTempProfile(prev => ({ ...prev, gender }))}
                        >
                          <Text style={[
                            styles.genderBtnText,
                            tempProfile.gender === gender && styles.genderBtnTextActive,
                          ]}>
                            {gender.charAt(0).toUpperCase() + gender.slice(1)}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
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
                      placeholder="Enter your height"
                    />
                  </View>
                  
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Activity Level</Text>
                    <View style={styles.activitySelector}>
                      {activityLevels.map((level) => (
                        <TouchableOpacity
                          key={level.value}
                          style={[
                            styles.activityBtn,
                            tempProfile.activityLevel === level.value && styles.activityBtnActive,
                          ]}
                          onPress={() => setTempProfile(prev => ({ ...prev, activityLevel: level.value }))}
                        >
                          <Text style={[
                            styles.activityBtnText,
                            tempProfile.activityLevel === level.value && styles.activityBtnTextActive,
                          ]}>
                            {level.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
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
                      onPress={handleSaveProfile}
                    >
                      <Text style={styles.saveBtnText}>Save Profile</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <View style={styles.profileDisplay}>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Name</Text>
                    <Text style={styles.profileValue}>{profile.name || 'Not set'}</Text>
                  </View>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Age</Text>
                    <Text style={styles.profileValue}>{profile.age} years</Text>
                  </View>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Gender</Text>
                    <Text style={styles.profileValue}>{profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1)}</Text>
                  </View>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Height</Text>
                    <Text style={styles.profileValue}>{profile.height} cm</Text>
                  </View>
                  <View style={styles.profileItem}>
                    <Text style={styles.profileLabel}>Activity Level</Text>
                    <Text style={styles.profileValue}>{getActivityLevelLabel(profile.activityLevel)}</Text>
                  </View>
                </View>
              )}
            </View>
          </View>
          
          {/* Health Insights */}
          <View style={styles.insightsSection}>
            <Text style={styles.sectionTitle}>Health Insights</Text>
            <View style={styles.insightsGrid}>
              {healthInsights.map((insight, index) => (
                <View key={index} style={styles.insightCard}>
                  <Text style={styles.insightIcon}>{insight.icon}</Text>
                  <Text style={styles.insightTitle}>{insight.title}</Text>
                  <Text style={[styles.insightValue, { color: insight.color }]}>
                    {insight.value}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          
          {/* Current Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Current Stats</Text>
            <View style={styles.statsCard}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Current Weight</Text>
                <Text style={styles.statValue}>{currentWeight} kg</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>BMI</Text>
                <Text style={styles.statValue}>{bmi.toFixed(1)}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Healthy Range</Text>
                <Text style={styles.statValue}>{idealRange.min} - {idealRange.max} kg</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Distance to Goal</Text>
                <Text style={styles.statValue}>
                  {Math.abs(currentWeight - idealRange.min).toFixed(1)} kg
                </Text>
              </View>
            </View>
          </View>
          
          {/* Recommendations */}
          <View style={styles.recommendationsSection}>
            <Text style={styles.sectionTitle}>Recommendations</Text>
            <View style={styles.recommendationsCard}>
              {bmiCategory.key === 'underweight' && (
                <View style={styles.recommendation}>
                  <Text style={styles.recommendationIcon}>💡</Text>
                  <Text style={styles.recommendationText}>
                    Consider consulting with a healthcare provider about healthy weight gain strategies.
                  </Text>
                </View>
              )}
              {bmiCategory.key === 'normal' && (
                <View style={styles.recommendation}>
                  <Text style={styles.recommendationIcon}>🎉</Text>
                  <Text style={styles.recommendationText}>
                    Great job! You're within the healthy weight range. Maintain your current lifestyle.
                  </Text>
                </View>
              )}
              {bmiCategory.key === 'overweight' && (
                <View style={styles.recommendation}>
                  <Text style={styles.recommendationIcon}>🏃</Text>
                  <Text style={styles.recommendationText}>
                    Consider increasing physical activity and focusing on a balanced diet.
                  </Text>
                </View>
              )}
              {bmiCategory.key === 'obese' && (
                <View style={styles.recommendation}>
                  <Text style={styles.recommendationIcon}>👨‍⚕️</Text>
                  <Text style={styles.recommendationText}>
                    Consider consulting with a healthcare provider for a comprehensive weight management plan.
                  </Text>
                </View>
              )}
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
  profileSection: {
    marginBottom: spacing.xl,
  },
  profileCard: {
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
  genderSelector: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  genderBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  genderBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  genderBtnText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  genderBtnTextActive: {
    color: colors.textLight,
  },
  activitySelector: {
    gap: spacing.sm,
  },
  activityBtn: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  activityBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  activityBtnText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  activityBtnTextActive: {
    color: colors.textLight,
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
  profileDisplay: {
    gap: spacing.md,
  },
  profileItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  profileLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  profileValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  insightsSection: {
    marginBottom: spacing.xl,
  },
  insightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  insightCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  insightIcon: {
    fontSize: 24,
    marginBottom: spacing.sm,
  },
  insightTitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  insightValue: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statsSection: {
    marginBottom: spacing.xl,
  },
  statsCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  statLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  statValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  recommendationsSection: {
    marginBottom: spacing.xl,
  },
  recommendationsCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  recommendation: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  recommendationIcon: {
    fontSize: 20,
    marginTop: spacing.xs,
  },
  recommendationText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

export default ProfileScreen;
