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
import { useStepStore, CHALLENGES } from '../store/stepStore';
import TextIcon from '../components/TextIcon';

const ChallengesScreen = () => {
  const { 
    todaySteps, 
    todayDistance, 
    todayCalories,
    activeChallenges, 
    challengeHistory,
    startChallenge,
    level,
    xp,
  } = useStepStore();
  
  const [selectedTab, setSelectedTab] = useState('active');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const getChallengeProgress = (challenge) => {
    let progress = 0;
    switch (challenge.type) {
      case 'steps':
        progress = todaySteps;
        break;
      case 'distance':
        progress = todayDistance;
        break;
      case 'calories':
        progress = todayCalories;
        break;
    }
    return Math.min((progress / challenge.target) * 100, 100);
  };
  
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return colors.easy;
      case 'medium': return colors.medium;
      case 'hard': return colors.hard;
      case 'epic': return colors.epic;
      default: return colors.primary;
    }
  };
  
  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case 'easy': return icons.easy;
      case 'medium': return icons.medium;
      case 'hard': return icons.hard;
      case 'epic': return icons.epic;
      default: return icons.star;
    }
  };
  
  const availableChallenges = CHALLENGES.filter(
    challenge => !activeChallenges.some(a => a.id === challenge.id)
  );
  
  const renderChallengeCard = (challenge, isActive = false) => {
    const progress = getChallengeProgress(challenge);
    const difficultyColor = getDifficultyColor(challenge.difficulty);
    
    return (
      <View key={challenge.id} style={styles.challengeCard}>
        <View style={styles.challengeHeader}>
          <View style={styles.challengeIcon}>
            <Text style={styles.challengeEmoji}>{challenge.icon}</Text>
          </View>
          <View style={styles.challengeInfo}>
            <Text style={styles.challengeName}>{challenge.name}</Text>
            <Text style={styles.challengeDesc}>{challenge.description}</Text>
            <View style={styles.challengeMeta}>
              <View style={[styles.difficultyBadge, { backgroundColor: difficultyColor + '20' }]}>
                <Text style={[styles.difficultyText, { color: difficultyColor }]}>
                  {getDifficultyIcon(challenge.difficulty)} {challenge.difficulty}
                </Text>
              </View>
              <Text style={styles.rewardText}>
                {icons.xp} {challenge.reward.xp} XP • {icons.coins} {challenge.reward.coins}
              </Text>
            </View>
          </View>
        </View>
        
        {isActive && (
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>Progress</Text>
              <Text style={styles.progressValue}>
                {Math.round(progress)}%
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: difficultyColor }]} />
            </View>
          </View>
        )}
        
        {!isActive && (
          <TouchableOpacity 
            style={[styles.startBtn, { backgroundColor: difficultyColor }]}
            onPress={() => startChallenge(challenge.id)}
          >
            <Text style={styles.startBtnText}>Start Challenge</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.secondary, colors.secondaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Challenges</Text>
            <Text style={styles.subtitle}>Complete challenges to earn rewards</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* User Stats */}
          <View style={styles.statsSection}>
            <View style={styles.statsCard}>
              <View style={styles.statItem}>
                <TextIcon name={icons.trophy} size={24} color={colors.gold} />
                <Text style={styles.statValue}>{challengeHistory.length}</Text>
                <Text style={styles.statLabel}>Completed</Text>
              </View>
              <View style={styles.statItem}>
                <TextIcon name={icons.star} size={24} color={colors.secondary} />
                <Text style={styles.statValue}>{xp}</Text>
                <Text style={styles.statLabel}>Total XP</Text>
              </View>
              <View style={styles.statItem}>
                <TextIcon name={icons.level} size={24} color={colors.primary} />
                <Text style={styles.statValue}>{level}</Text>
                <Text style={styles.statLabel}>Level</Text>
              </View>
            </View>
          </View>
          
          {/* Tab Navigation */}
          <View style={styles.tabSection}>
            <View style={styles.tabBar}>
              <TouchableOpacity
                style={[styles.tab, selectedTab === 'active' && styles.tabActive]}
                onPress={() => setSelectedTab('active')}
              >
                <Text style={[styles.tabText, selectedTab === 'active' && styles.tabTextActive]}>
                  Active ({activeChallenges.length})
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, selectedTab === 'available' && styles.tabActive]}
                onPress={() => setSelectedTab('available')}
              >
                <Text style={[styles.tabText, selectedTab === 'available' && styles.tabTextActive]}>
                  Available ({availableChallenges.length})
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, selectedTab === 'completed' && styles.tabActive]}
                onPress={() => setSelectedTab('completed')}
              >
                <Text style={[styles.tabText, selectedTab === 'completed' && styles.tabTextActive]}>
                  Completed ({challengeHistory.length})
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Challenges List */}
          <View style={styles.challengesSection}>
            {selectedTab === 'active' && (
              <>
                {activeChallenges.length === 0 ? (
                  <View style={styles.emptyCard}>
                    <TextIcon name={icons.target} size={32} color={colors.textMuted} />
                    <Text style={styles.emptyText}>No active challenges</Text>
                    <Text style={styles.emptySubtext}>Start a challenge to begin earning rewards!</Text>
                  </View>
                ) : (
                  activeChallenges.map(challenge => renderChallengeCard(challenge, true))
                )}
              </>
            )}
            
            {selectedTab === 'available' && (
              <>
                {availableChallenges.length === 0 ? (
                  <View style={styles.emptyCard}>
                    <TextIcon name={icons.trophy} size={32} color={colors.textMuted} />
                    <Text style={styles.emptyText}>All challenges active!</Text>
                    <Text style={styles.emptySubtext}>Complete some challenges to unlock more.</Text>
                  </View>
                ) : (
                  availableChallenges.map(challenge => renderChallengeCard(challenge, false))
                )}
              </>
            )}
            
            {selectedTab === 'completed' && (
              <>
                {challengeHistory.length === 0 ? (
                  <View style={styles.emptyCard}>
                    <TextIcon name={icons.medal} size={32} color={colors.textMuted} />
                    <Text style={styles.emptyText}>No completed challenges yet</Text>
                    <Text style={styles.emptySubtext}>Complete your first challenge to see it here!</Text>
                  </View>
                ) : (
                  challengeHistory.slice().reverse().map(challenge => (
                    <View key={challenge.id} style={styles.completedCard}>
                      <View style={styles.completedHeader}>
                        <Text style={styles.completedEmoji}>{challenge.icon}</Text>
                        <View style={styles.completedInfo}>
                          <Text style={styles.completedName}>{challenge.name}</Text>
                          <Text style={styles.completedDesc}>{challenge.description}</Text>
                          <Text style={styles.completedTime}>
                            Completed {new Date(challenge.completedAt).toLocaleDateString()}
                          </Text>
                        </View>
                        <View style={styles.completedReward}>
                          <Text style={styles.rewardXP}>{icons.xp} {challenge.reward.xp}</Text>
                          <Text style={styles.rewardCoins}>{icons.coins} {challenge.reward.coins}</Text>
                        </View>
                      </View>
                    </View>
                  ))
                )}
              </>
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
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  statsSection: {
    marginBottom: spacing.lg,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  tabSection: {
    marginBottom: spacing.lg,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xs,
    ...layout.shadow,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: dimensions.borderRadiusSmall,
  },
  tabActive: {
    backgroundColor: colors.secondaryLight,
  },
  tabText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  tabTextActive: {
    color: colors.secondaryDark,
  },
  challengesSection: {
    marginBottom: spacing.xl,
  },
  challengeCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  challengeHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  challengeIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  challengeEmoji: {
    fontSize: 24,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  challengeDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  challengeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  difficultyBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  rewardText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  progressSection: {
    marginTop: spacing.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  progressText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  progressValue: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.borderLight,
    borderRadius: 3,
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  startBtn: {
    padding: spacing.md,
    borderRadius: dimensions.borderRadiusSmall,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  startBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  completedCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  completedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedEmoji: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  completedInfo: {
    flex: 1,
  },
  completedName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  completedDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  completedTime: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  completedReward: {
    alignItems: 'flex-end',
  },
  rewardXP: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.secondary,
  },
  rewardCoins: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.warning,
    marginTop: spacing.xs,
  },
});

export default ChallengesScreen;
