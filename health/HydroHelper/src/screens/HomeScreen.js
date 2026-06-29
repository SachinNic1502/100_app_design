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

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWaterStore } from '../store/waterStore';
import TextIcon from '../components/TextIcon';

const HomeScreen = () => {
  const { 
    todayIntake, 
    dailyGoal, 
    glassSize,
    addWater,
    removeWater,
    todayEntries,
    currentStreak,
    getProgress,
    getRemaining,
    updateStreak,
    achievements,
  } = useWaterStore();

  const progress = getProgress();
  const remaining = getRemaining();
  const percentage = Math.round(progress * 100);
  
  // Animation values
  const waveAnim = useRef(new Animated.Value(0)).current;
  const headerAnim = useRef(new Animated.Value(0)).current;
  const statsAnim = useRef(new Animated.Value(0)).current;
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    // Header animation
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Stats animation
    Animated.timing(statsAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    // Wave animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    updateStreak();
  }, []);

  // Celebration when goal reached
  useEffect(() => {
    if (percentage >= 100 && !showCelebration) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  }, [percentage]);

  const handleAddWater = () => {
    addWater(glassSize);
  };

  const handleQuickAdd = (amount) => {
    addWater(amount);
  };

  const getStatusMessage = () => {
    if (percentage >= 100) return `${icons.trophy} Goal reached! Great job!`;
    if (percentage >= 75) return `${icons.fire} Almost there! Keep going!`;
    if (percentage >= 50) return `${icons.water} Good progress! Stay hydrated!`;
    if (percentage >= 25) return `${icons.sunny} Nice start! Drink more water!`;
    return `${icons.water} Let's hydrate! Add your first glass!`;
  };

  const getStatusColor = () => {
    if (percentage >= 100) return colors.progressComplete;
    if (percentage >= 75) return colors.progressHigh;
    if (percentage >= 50) return colors.progressMid;
    return colors.progressLow;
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
            <View style={styles.headerTop}>
              <Text style={styles.greeting}>Stay Hydrated!</Text>
              {currentStreak > 0 && (
                <View style={styles.streakBadge}>
                  <TextIcon name={icons.streak} size={16} color={colors.warning} />
                  <Text style={styles.streakText}>{currentStreak} day streak</Text>
                </View>
              )}
            </View>
            <Text style={styles.date}>{new Date().toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric' })}</Text>
          </Animated.View>
        </LinearGradient>

        {/* Water Progress */}
        <Animated.View style={[
          styles.progressSection,
          {
            opacity: statsAnim,
            transform: [{ scale: statsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.9, 1]
            }) }]
          }
        ]}>
          {/* Water Bottle Visualization */}
          <View style={styles.bottleContainer}>
            <View style={styles.bottle}>
              {/* Water fill */}
              <View style={[styles.waterFill, { height: `${Math.max(progress * 100, 5)}%` }]}>
                <Animated.View style={[
                  styles.wave,
                  {
                    transform: [{
                      translateX: waveAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-20, 20]
                      })
                    }]
                  }
                ]} />
              </View>
              
              {/* Percentage text */}
              <View style={styles.percentageOverlay}>
                <Text style={styles.percentageText}>{percentage}%</Text>
                <Text style={styles.intakeText}>{todayIntake} / {dailyGoal} ml</Text>
              </View>
            </View>
            
            {/* Bubbles decoration */}
            <View style={styles.bubblesContainer}>
              {[...Array(5)].map((_, i) => (
                <View key={i} style={[styles.bubble, { 
                  left: 20 + i * 30, 
                  animationDelay: `${i * 0.5}s`,
                  opacity: progress > (i * 0.2) ? 0.6 : 0.1
                }]} />
              ))}
            </View>
          </View>

          {/* Status Message */}
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20' }]}>
            <Text style={[styles.statusText, { color: getStatusColor() }]}>
              {getStatusMessage()}
            </Text>
          </View>

          {/* Quick Add Buttons */}
          <View style={styles.quickAddContainer}>
            <Text style={styles.quickAddLabel}>Quick Add</Text>
            <View style={styles.quickAddButtons}>
              <TouchableOpacity style={styles.quickAddBtn} onPress={() => handleQuickAdd(200)}>
                <TextIcon name={icons.glass} size={20} color={colors.primary} />
                <Text style={styles.quickAddText}>200ml</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.quickAddBtn} onPress={() => handleQuickAdd(330)}>
                <TextIcon name={icons.waterBottle} size={20} color={colors.primary} />
                <Text style={styles.quickAddText}>330ml</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.quickAddBtn} onPress={() => handleQuickAdd(500)}>
                <TextIcon name={icons.drink} size={20} color={colors.primary} />
                <Text style={styles.quickAddText}>500ml</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Main Add Button */}
          <TouchableOpacity style={styles.addButton} onPress={handleAddWater}>
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.addButtonGradient}>
              <TextIcon name={icons.add} size={32} color={colors.textLight} />
              <Text style={styles.addButtonText}>Add {glassSize}ml</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Today's Entries */}
          {todayEntries.length > 0 && (
            <View style={styles.entriesSection}>
              <Text style={styles.entriesTitle}>Today's Entries</Text>
              {todayEntries.slice().reverse().map((entry) => (
                <View key={entry.id} style={styles.entryItem}>
                  <View style={styles.entryInfo}>
                    <TextIcon name={icons.water} size={20} color={colors.primary} />
                    <Text style={styles.entryAmount}>{entry.amount}ml</Text>
                    <Text style={styles.entryTime}>{entry.time}</Text>
                  </View>
                  <TouchableOpacity onPress={() => removeWater(entry.id)}>
                    <TextIcon name={icons.delete} size={18} color={colors.error} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {/* Remaining */}
          {remaining > 0 && (
            <View style={styles.remainingContainer}>
              <TextIcon name={icons.water} size={16} color={colors.textSecondary} />
              <Text style={styles.remainingText}>{remaining}ml to reach your goal</Text>
            </View>
          )}
        </Animated.View>

        {/* Achievements Preview */}
        <Animated.View style={[
          styles.achievementsSection,
          {
            opacity: statsAnim,
            transform: [{ translateY: statsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsRow}>
            {achievements.filter(a => a.unlocked).slice(0, 3).map((achievement) => (
              <View key={achievement.id} style={styles.achievementBadge}>
                <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                <Text style={styles.achievementTitle}>{achievement.title}</Text>
              </View>
            ))}
            {achievements.filter(a => a.unlocked).length === 0 && (
              <Text style={styles.noAchievements}>Start drinking water to unlock achievements!</Text>
            )}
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  date: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadius,
    gap: spacing.xs,
  },
  streakText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textLight,
  },
  progressSection: {
    padding: spacing.lg,
    marginTop: -20,
  },
  bottleContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  bottle: {
    width: 180,
    height: 280,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: colors.waterMid,
    backgroundColor: colors.waterSurface,
    overflow: 'hidden',
    position: 'relative',
  },
  waterFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.waterMid,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  wave: {
    position: 'absolute',
    top: -10,
    left: -20,
    right: -20,
    height: 20,
    backgroundColor: colors.waterLight,
    borderRadius: 10,
    opacity: 0.5,
  },
  percentageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentageText: {
    fontSize: fontSize.huge,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  intakeText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  bubblesContainer: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    height: 240,
  },
  bubble: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.waterLight,
    bottom: 0,
  },
  statusBadge: {
    alignSelf: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: dimensions.borderRadiusLarge,
    marginBottom: spacing.lg,
  },
  statusText: {
    fontSize: fontSize.base,
    fontWeight: '600',
  },
  quickAddContainer: {
    marginBottom: spacing.lg,
  },
  quickAddLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  quickAddButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  quickAddBtn: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickAddText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    marginTop: spacing.xs,
    fontWeight: '600',
  },
  addButton: {
    borderRadius: dimensions.borderRadiusLarge,
    overflow: 'hidden',
    ...layout.shadowLarge,
  },
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.sm,
  },
  addButtonText: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  entriesSection: {
    marginTop: spacing.lg,
  },
  entriesTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  entryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  entryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  entryAmount: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  entryTime: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  remainingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
    gap: spacing.xs,
  },
  remainingText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  achievementsSection: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  achievementsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  achievementBadge: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 100,
  },
  achievementIcon: {
    fontSize: fontSize.xxl,
    marginBottom: spacing.xs,
  },
  achievementTitle: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  noAchievements: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
});

export default HomeScreen;
