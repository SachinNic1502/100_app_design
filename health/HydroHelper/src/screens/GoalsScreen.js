import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWaterStore } from '../store/waterStore';
import TextIcon from '../components/TextIcon';

const glassSizes = [
  { ml: 150, icon: icons.glass, label: 'Small Glass' },
  { ml: 250, icon: icons.waterBottle, label: 'Glass' },
  { ml: 330, icon: icons.drink, label: 'Small Bottle' },
  { ml: 500, icon: icons.cup, label: 'Large Bottle' },
  { ml: 750, icon: icons.water, label: 'Sports Bottle' },
  { ml: 1000, icon: icons.waterDrop, label: 'Liter' },
];

const goalPresets = [1500, 2000, 2500, 3000, 3500, 4000];

const GoalsScreen = () => {
  const { dailyGoal, glassSize, updateDailyGoal, updateGlassSize, achievements } = useWaterStore();
  
  const [customGoal, setCustomGoal] = useState(dailyGoal.toString());
  const [customGlass, setCustomGlass] = useState(glassSize.toString());
  const [showCustomGoal, setShowCustomGoal] = useState(false);
  const [showCustomGlass, setShowCustomGlass] = useState(false);
  
  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    Animated.timing(contentAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleGoalChange = (goal) => {
    updateDailyGoal(goal);
    setCustomGoal(goal.toString());
    setShowCustomGoal(false);
  };

  const handleGlassChange = (size) => {
    updateGlassSize(size);
    setCustomGlass(size.toString());
    setShowCustomGlass(false);
  };

  const handleCustomGoalSave = () => {
    const goal = parseInt(customGoal, 10);
    if (goal >= 500 && goal <= 5000) {
      updateDailyGoal(goal);
      setShowCustomGoal(false);
    } else {
      Alert.alert('Invalid Goal', 'Please enter a goal between 500ml and 5000ml');
    }
  };

  const handleCustomGlassSave = () => {
    const size = parseInt(customGlass, 10);
    if (size >= 50 && size <= 2000) {
      updateGlassSize(size);
      setShowCustomGlass(false);
    } else {
      Alert.alert('Invalid Size', 'Please enter a size between 50ml and 2000ml');
    }
  };

  const getHydrationTip = () => {
    if (dailyGoal < 1500) return 'This is a minimal goal. Consider increasing for better hydration.';
    if (dailyGoal < 2000) return 'Good starting point for light activity levels.';
    if (dailyGoal < 2500) return 'Recommended for most adults. Great choice!';
    if (dailyGoal < 3000) return 'Excellent for active individuals and warm climates.';
    return 'High goal for athletes or very active lifestyles. Stay mindful!';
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
            <Text style={styles.title}>Your Goals</Text>
            <Text style={styles.subtitle}>Customize your hydration targets</Text>
          </Animated.View>
        </LinearGradient>

        {/* Current Goals Summary */}
        <Animated.View style={[
          styles.summarySection,
          {
            opacity: contentAnim,
            transform: [{ scale: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.9, 1]
            }) }]
          }
        ]}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryItem}>
              <TextIcon name={icons.target} size={32} color={colors.primary} />
              <Text style={styles.summaryValue}>{dailyGoal}ml</Text>
              <Text style={styles.summaryLabel}>Daily Goal</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <TextIcon name={icons.waterBottle} size={32} color={colors.secondary} />
              <Text style={styles.summaryValue}>{glassSize}ml</Text>
              <Text style={styles.summaryLabel}>Default Glass</Text>
            </View>
          </View>
          
          <View style={styles.tipCard}>
            <TextIcon name={icons.lightbulb} size={20} color={colors.warning} />
            <Text style={styles.tipText}>{getHydrationTip()}</Text>
          </View>
        </Animated.View>

        {/* Daily Goal Selection */}
        <Animated.View style={[
          styles.section,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Daily Water Goal</Text>
          
          <View style={styles.goalGrid}>
            {goalPresets.map((goal) => (
              <TouchableOpacity
                key={goal}
                style={[
                  styles.goalBtn,
                  dailyGoal === goal && styles.goalBtnActive
                ]}
                onPress={() => handleGoalChange(goal)}
              >
                <Text style={[
                  styles.goalBtnText,
                  dailyGoal === goal && styles.goalBtnTextActive
                ]}>
                  {goal}ml
                </Text>
                <Text style={[
                  styles.goalBtnSubtext,
                  dailyGoal === goal && styles.goalBtnTextActive
                ]}>
                  {Math.round(goal / glassSize)} glasses
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity 
            style={styles.customBtn}
            onPress={() => setShowCustomGoal(!showCustomGoal)}
          >
            <TextIcon name={icons.edit} size={16} color={colors.primary} />
            <Text style={styles.customBtnText}>
              {showCustomGoal ? 'Hide Custom Goal' : 'Set Custom Goal'}
            </Text>
          </TouchableOpacity>
          
          {showCustomGoal && (
            <View style={styles.customInputContainer}>
              <TextInput
                style={styles.customInput}
                value={customGoal}
                onChangeText={setCustomGoal}
                keyboardType="number-pad"
                placeholder="Enter goal in ml"
                maxLength={4}
              />
              <Text style={styles.customInputUnit}>ml</Text>
              <TouchableOpacity style={styles.saveBtn} onPress={handleCustomGoalSave}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>

        {/* Glass Size Selection */}
        <Animated.View style={[
          styles.section,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Default Glass Size</Text>
          
          <View style={styles.glassGrid}>
            {glassSizes.map((size) => (
              <TouchableOpacity
                key={size.ml}
                style={[
                  styles.glassBtn,
                  glassSize === size.ml && styles.glassBtnActive
                ]}
                onPress={() => handleGlassChange(size.ml)}
              >
                <Text style={styles.glassIcon}>{size.icon}</Text>
                <Text style={[
                  styles.glassLabel,
                  glassSize === size.ml && styles.glassLabelActive
                ]}>
                  {size.ml}ml
                </Text>
                <Text style={[
                  styles.glassSublabel,
                  glassSize === size.ml && styles.glassLabelActive
                ]}>
                  {size.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity 
            style={styles.customBtn}
            onPress={() => setShowCustomGlass(!showCustomGlass)}
          >
            <TextIcon name={icons.edit} size={16} color={colors.primary} />
            <Text style={styles.customBtnText}>
              {showCustomGlass ? 'Hide Custom Size' : 'Set Custom Size'}
            </Text>
          </TouchableOpacity>
          
          {showCustomGlass && (
            <View style={styles.customInputContainer}>
              <TextInput
                style={styles.customInput}
                value={customGlass}
                onChangeText={setCustomGlass}
                keyboardType="number-pad"
                placeholder="Enter size in ml"
                maxLength={4}
              />
              <Text style={styles.customInputUnit}>ml</Text>
              <TouchableOpacity style={styles.saveBtn} onPress={handleCustomGlassSave}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </Animated.View>

        {/* Achievements */}
        <Animated.View style={[
          styles.section,
          {
            opacity: contentAnim,
            transform: [{ translateY: contentAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          {achievements.map((achievement) => (
            <View key={achievement.id} style={[
              styles.achievementItem,
              achievement.unlocked && styles.achievementUnlocked
            ]}>
              <Text style={styles.achievementIcon}>{achievement.icon}</Text>
              <View style={styles.achievementInfo}>
                <Text style={[
                  styles.achievementTitle,
                  achievement.unlocked && styles.achievementTitleUnlocked
                ]}>
                  {achievement.title}
                </Text>
                <Text style={styles.achievementDesc}>{achievement.description}</Text>
              </View>
              {achievement.unlocked && (
                <TextIcon name={icons.check} size={20} color={colors.success} />
              )}
            </View>
          ))}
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
  summarySection: {
    padding: spacing.lg,
    marginTop: -20,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...layout.shadow,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },
  summaryValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  summaryLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warning + '15',
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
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
  goalGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  goalBtn: {
    flex: 1,
    minWidth: 100,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  goalBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  goalBtnText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  goalBtnTextActive: {
    color: colors.textLight,
  },
  goalBtnSubtext: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  customBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
    padding: spacing.md,
    gap: spacing.xs,
  },
  customBtnText: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '600',
  },
  customInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
  },
  customInput: {
    flex: 1,
    fontSize: fontSize.base,
    padding: spacing.sm,
  },
  customInputUnit: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginRight: spacing.md,
  },
  saveBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusSmall,
  },
  saveBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  glassGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  glassBtn: {
    flex: 1,
    minWidth: 90,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  glassBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  glassIcon: {
    fontSize: fontSize.xxl,
  },
  glassLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  glassLabelActive: {
    color: colors.textLight,
  },
  glassSublabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
    opacity: 0.6,
  },
  achievementUnlocked: {
    opacity: 1,
    borderColor: colors.success,
    backgroundColor: colors.success + '10',
  },
  achievementIcon: {
    fontSize: fontSize.xxl,
    marginRight: spacing.md,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  achievementTitleUnlocked: {
    color: colors.textPrimary,
  },
  achievementDesc: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
});

export default GoalsScreen;
