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
import { useYogaStore, SESSIONS } from '../store/yogaStore';
import TextIcon from '../components/TextIcon';

const SessionsScreen = () => {
  const { 
    sessionHistory,
    weeklyGoal,
    startSession,
    getWeeklyStats,
  } = useYogaStore();
  
  const [selectedTab, setSelectedTab] = useState('all');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const weeklyStats = getWeeklyStats();
  
  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner': return colors.beginner;
      case 'intermediate': return colors.intermediate;
      case 'advanced': return colors.advanced;
      default: return colors.primary;
    }
  };
  
  const getFilteredSessions = () => {
    switch (selectedTab) {
      case 'beginner':
        return SESSIONS.filter(s => s.level === 'beginner');
      case 'intermediate':
        return SESSIONS.filter(s => s.level === 'intermediate');
      case 'advanced':
        return SESSIONS.filter(s => s.level === 'advanced');
      default:
        return SESSIONS;
    }
  };
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };
  
  const renderSessionCard = (session) => {
    const levelColor = getLevelColor(session.level);
    const isCompleted = sessionHistory.some(h => h.id === session.id);
    
    return (
      <TouchableOpacity
        key={session.id}
        style={[styles.sessionCard, { 
          backgroundColor: levelColor + '15',
          borderColor: levelColor,
        }]}
        onPress={() => startSession(session.id)}
      >
        <View style={styles.sessionHeader}>
          <Text style={styles.sessionIcon}>{session.icon}</Text>
          <View style={styles.sessionInfo}>
            <Text style={styles.sessionName}>{session.name}</Text>
            <Text style={styles.sessionDescription}>{session.description}</Text>
          </View>
          {isCompleted && (
            <View style={styles.completedBadge}>
              <TextIcon name={icons.check} size={16} color={colors.success} />
            </View>
          )}
        </View>
        
        <View style={styles.sessionMeta}>
          <View style={[styles.levelBadge, { backgroundColor: levelColor + '30' }]}>
            <Text style={[styles.levelText, { color: levelColor }]}>
              {session.level}
            </Text>
          </View>
          <View style={styles.durationBadge}>
            <TextIcon name={icons.duration} size={14} color={colors.textSecondary} />
            <Text style={styles.durationText}>{session.duration} min</Text>
          </View>
          <View style={styles.posesBadge}>
            <TextIcon name={icons.poses} size={14} color={colors.textSecondary} />
            <Text style={styles.posesText}>{session.poses.length} poses</Text>
          </View>
        </View>
        
        <View style={styles.posesPreview}>
          {session.poses.slice(0, 5).map((poseId, index) => (
            <View key={`${session.id}-pose-${index}`} style={styles.poseDot} />
          ))}
          {session.poses.length > 5 && (
            <Text style={styles.moreText}>+{session.poses.length - 5}</Text>
          )}
        </View>
      </TouchableOpacity>
    );
  };
  
  const renderHistoryItem = (session) => {
    const originalSession = SESSIONS.find(s => s.id === session.id);
    if (!originalSession) return null;
    
    return (
      <View key={session.id} style={styles.historyItem}>
        <View style={styles.historyIcon}>
          <Text style={styles.historyEmoji}>{originalSession.icon}</Text>
        </View>
        <View style={styles.historyInfo}>
          <Text style={styles.historyName}>{session.name}</Text>
          <Text style={styles.historyDetails}>
            {formatTime(session.actualDuration)} • {session.duration} min planned
          </Text>
        </View>
        <View style={styles.historyTime}>
          <Text style={styles.historyDate}>{formatDate(session.completedAt)}</Text>
        </View>
      </View>
    );
  };
  
  const filteredSessions = getFilteredSessions();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.secondary, colors.secondaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Sessions</Text>
            <Text style={styles.subtitle}>Custom yoga programs</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Weekly Stats */}
          <View style={styles.statsSection}>
            <View style={styles.statsCard}>
              <View style={styles.statItem}>
                <TextIcon name={icons.calendar} size={24} color={colors.secondary} />
                <Text style={styles.statValue}>{weeklyStats.sessions}</Text>
                <Text style={styles.statLabel}>This Week</Text>
              </View>
              <View style={styles.statItem}>
                <TextIcon name={icons.duration} size={24} color={colors.primary} />
                <Text style={styles.statValue}>{Math.floor(weeklyStats.totalTime / 60)}</Text>
                <Text style={styles.statLabel}>Minutes</Text>
              </View>
              <View style={styles.statItem}>
                <TextIcon name={icons.target} size={24} color={colors.warning} />
                <Text style={styles.statValue}>{weeklyGoal}</Text>
                <Text style={styles.statLabel}>Weekly Goal</Text>
              </View>
            </View>
          </View>
          
          {/* Tab Navigation */}
          <View style={styles.tabSection}>
            <View style={styles.tabBar}>
              <TouchableOpacity
                style={[styles.tab, selectedTab === 'all' && styles.tabActive]}
                onPress={() => setSelectedTab('all')}
              >
                <Text style={[styles.tabText, selectedTab === 'all' && styles.tabTextActive]}>
                  All Sessions
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, selectedTab === 'beginner' && styles.tabActive]}
                onPress={() => setSelectedTab('beginner')}
              >
                <Text style={[styles.tabText, selectedTab === 'beginner' && styles.tabTextActive]}>
                  Beginner
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, selectedTab === 'intermediate' && styles.tabActive]}
                onPress={() => setSelectedTab('intermediate')}
              >
                <Text style={[styles.tabText, selectedTab === 'intermediate' && styles.tabTextActive]}>
                  Intermediate
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, selectedTab === 'advanced' && styles.tabActive]}
                onPress={() => setSelectedTab('advanced')}
              >
                <Text style={[styles.tabText, selectedTab === 'advanced' && styles.tabTextActive]}>
                  Advanced
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Sessions List */}
          <View style={styles.sessionsSection}>
            <Text style={styles.sectionTitle}>
              {filteredSessions.length} {selectedTab === 'all' ? 'Available Sessions' : `${selectedTab} Sessions`}
            </Text>
            {filteredSessions.map(renderSessionCard)}
          </View>
          
          {/* Recent History */}
          {sessionHistory.length > 0 && (
            <View style={styles.historySection}>
              <Text style={styles.sectionTitle}>Recent Sessions</Text>
              {sessionHistory.slice().reverse().slice(0, 5).map(renderHistoryItem)}
            </View>
          )}
          
          {/* Create Custom Session */}
          <View style={styles.createSection}>
            <View style={styles.createCard}>
              <TextIcon name={icons.add} size={32} color={colors.primary} />
              <Text style={styles.createTitle}>Create Custom Session</Text>
              <Text style={styles.createDesc}>
                Design your own yoga flow with your favorite poses
              </Text>
              <TouchableOpacity style={styles.createBtn}>
                <Text style={styles.createBtnText}>Coming Soon</Text>
              </TouchableOpacity>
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
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  sessionsSection: {
    marginBottom: spacing.xl,
  },
  sessionCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    ...layout.shadow,
  },
  sessionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sessionIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sessionDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  completedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.success + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sessionMeta: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  levelBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  levelText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.borderLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    gap: spacing.xs,
  },
  durationText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  posesBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.borderLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    gap: spacing.xs,
  },
  posesText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  posesPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  poseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  moreText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  historySection: {
    marginBottom: spacing.xl,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  historyEmoji: {
    fontSize: 20,
  },
  historyInfo: {
    flex: 1,
  },
  historyName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  historyDetails: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  historyTime: {
    alignItems: 'flex-end',
  },
  historyDate: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  createSection: {
    marginBottom: spacing.xl,
  },
  createCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  createTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: spacing.md,
  },
  createDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  createBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    marginTop: spacing.md,
  },
  createBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
});

export default SessionsScreen;
