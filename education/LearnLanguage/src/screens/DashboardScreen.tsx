import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import useLearnLanguageStore from '../store/learnLanguageStore';

const DashboardScreen = () => {
  const { getStats, settings, getDueCards } = useLearnLanguageStore();
  const stats = getStats();
  const dueCards = getDueCards();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryLight, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>LearnLanguage</Text>
          <Text style={styles.headerSubtitle}>Master {settings.targetLanguage} with spaced repetition</Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icons.trophy}</Text>
            <Text style={styles.statValue}>{stats.masteredCards}</Text>
            <Text style={styles.statLabel}>Mastered</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icons.lightning}</Text>
            <Text style={styles.statValue}>{stats.learningCards}</Text>
            <Text style={styles.statLabel}>Learning</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icons.star}</Text>
            <Text style={styles.statValue}>{stats.newCards}</Text>
            <Text style={styles.statLabel}>New Cards</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icons.fire}</Text>
            <Text style={styles.statValue}>{stats.streakDays}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Today's Progress</Text>
            <Text style={styles.summaryValue}>{stats.todayReviewed}/{settings.dailyGoal}</Text>
            <Text style={styles.summarySubtitle}>Cards reviewed</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Due for Review</Text>
            <Text style={styles.summaryValue}>{dueCards.length}</Text>
            <Text style={styles.summarySubtitle}>Cards ready to practice</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Accuracy Today</Text>
            <Text style={styles.summaryValue}>
              {stats.todayReviewed > 0 ? ((stats.todayCorrect / stats.todayReviewed) * 100).toFixed(0) : 0}%
            </Text>
            <Text style={styles.summarySubtitle}>{stats.todayCorrect} correct / {stats.todayIncorrect} incorrect</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.xl, paddingBottom: spacing.xxl },
  headerTitle: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.textOnPrimary },
  headerSubtitle: { fontSize: fontSize.base, color: colors.textOnPrimary + 'CC', marginTop: spacing.xs },
  content: { padding: spacing.lg },
  statCard: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  statIcon: { fontSize: 32, marginBottom: spacing.sm },
  statValue: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.textPrimary },
  statLabel: { fontSize: fontSize.sm, color: colors.textSecondary },
  summaryCard: { backgroundColor: colors.primary, borderRadius: dimensions.borderRadiusXL, padding: spacing.xl, marginBottom: spacing.md, alignItems: 'center' },
  summaryTitle: { fontSize: fontSize.base, color: colors.textOnPrimary },
  summaryValue: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.textOnPrimary },
  summarySubtitle: { fontSize: fontSize.sm, color: colors.textOnPrimary + 'CC' },
});

export default DashboardScreen;
