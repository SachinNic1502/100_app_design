import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMeditationStore } from '../store/meditationStore';
import TextIcon from '../components/TextIcon';

const SessionsScreen = ({ navigation }) => {
  const { sessions, totalSessions, totalMinutes } = useMeditationStore();

  const recentSessions = sessions.slice(0, 10);

  const renderSessionItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.sessionItem}
      onPress={() => navigation.navigate('SessionDetail', { sessionId: item.id })}
    >
      <View style={styles.sessionIcon}>
        <TextIcon name={icons.selfImprovement} size={24} color={colors.primary} />
      </View>
      <View style={styles.sessionInfo}>
        <Text style={styles.sessionType}>{item.type}</Text>
        <Text style={styles.sessionDuration}>
          {Math.floor(item.duration / 60)} min
        </Text>
        <Text style={styles.sessionDate}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
      </View>
      <TextIcon name={icons.chevronRight} size={20} color={colors.textSecondary} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meditation Sessions</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalSessions}</Text>
          <Text style={styles.statLabel}>Total Sessions</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{totalMinutes}</Text>
          <Text style={styles.statLabel}>Total Minutes</Text>
        </View>
      </View>

      {/* Sessions List */}
      <View style={styles.sessionsContainer}>
        <Text style={styles.sectionTitle}>Recent Sessions</Text>
        {recentSessions.length > 0 ? (
          <FlatList
            data={recentSessions}
            renderItem={renderSessionItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <TextIcon name={icons.selfImprovement} size={48} color={colors.textSecondary} />
            <Text style={styles.emptyText}>No sessions yet</Text>
            <Text style={styles.emptySubtext}>Start your first meditation session</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    fontFamily: typography.headerFont,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
    ...layout.shadow,
  },
  statNumber: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.primary,
    fontFamily: typography.monoFont,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontFamily: typography.bodyFont,
  },
  sessionsContainer: {
    flex: 1,
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
    fontFamily: typography.subHeaderFont,
  },
  sessionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  sessionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionType: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    fontFamily: typography.subHeaderFont,
  },
  sessionDuration: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontFamily: typography.bodyFont,
  },
  sessionDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontFamily: typography.bodyFont,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: spacing.md,
    fontFamily: typography.subHeaderFont,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: spacing.xs,
    fontFamily: typography.bodyFont,
  },
});

export default SessionsScreen;
