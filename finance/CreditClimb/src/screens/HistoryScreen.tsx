import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useCreditClimbStore } from '../store/creditClimbStore';

const HistoryScreen = () => {
  const { creditScores } = useCreditClimbStore();

  const getScoreColor = (score: number) => {
    if (score >= 780) return colors.excellent;
    if (score >= 670) return colors.good;
    if (score >= 580) return colors.fair;
    return colors.poor;
  };

  const getScoreRange = (score: number) => {
    if (score >= 780) return 'Excellent';
    if (score >= 670) return 'Good';
    if (score >= 580) return 'Fair';
    return 'Poor';
  };

  const sortedScores = [...creditScores].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with gradient */}
        <LinearGradient 
          colors={[colors.primary, colors.primaryDark, colors.secondary]} 
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Score History</Text>
            <Text style={styles.headerSubtitle}>Track your credit score over time</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: colors.card + '40' }]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>{icons.score}</Text>
              </View>
              <Text style={styles.statValue}>{creditScores.length}</Text>
              <Text style={styles.statLabel}>Entries</Text>
            </View>
            {creditScores.length > 0 && (
              <View style={[styles.statCard, { backgroundColor: colors.card + '40' }]}>
                <View style={styles.statIconContainer}>
                  <Text style={styles.statIcon}>{icons.chart}</Text>
                </View>
                <Text style={styles.statValue}>
                  {sortedScores[0]?.score || 0}
                </Text>
                <Text style={styles.statLabel}>Latest</Text>
              </View>
            )}
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Score History</Text>

          {creditScores.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>{icons.history}</Text>
              <Text style={styles.emptyTitle}>No history yet</Text>
              <Text style={styles.emptySubtitle}>
                Add your first credit score to start tracking
              </Text>
            </View>
          ) : (
            sortedScores.map((score, index) => (
              <View key={score.id} style={styles.historyCard}>
                <View style={styles.historyLeft}>
                  <View style={[styles.scoreDot, { backgroundColor: getScoreColor(score.score) }]} />
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyDate}>
                      {new Date(score.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </Text>
                    <Text style={styles.historyRange}>{getScoreRange(score.score)}</Text>
                  </View>
                </View>
                <View style={styles.historyRight}>
                  <Text style={[styles.historyScore, { color: getScoreColor(score.score) }]}>
                    {score.score}
                  </Text>
                  {index > 0 && (
                    <Text style={[
                      styles.historyChange,
                      { color: score.score > sortedScores[index - 1].score ? colors.success : colors.danger }
                    ]}>
                      {score.score > sortedScores[index - 1].score ? '+' : ''}
                      {score.score - sortedScores[index - 1].score}
                    </Text>
                  )}
                </View>
              </View>
            ))
          )}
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
  headerGradient: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: colors.textOnPrimary + 'CC',
    marginTop: spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.card + '40',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  statIcon: {
    fontSize: 24,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textOnPrimary + 'CC',
    marginTop: spacing.xs,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  historyCard: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadiusXL,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  scoreDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  historyInfo: {
    flex: 1,
  },
  historyDate: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  historyRange: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  historyRight: {
    alignItems: 'flex-end',
  },
  historyScore: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
  },
  historyChange: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
});

export default HistoryScreen;
