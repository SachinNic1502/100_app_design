import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import useEquityEdgeStore from '../store/equityEdgeStore';

const VestingScreen = () => {
  const { grants, vestingEvents } = useEquityEdgeStore();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryLight, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>Vesting Schedule</Text>
          <Text style={styles.headerSubtitle}>Track your vesting timeline</Text>
        </LinearGradient>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Upcoming Vesting</Text>
          {grants.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>{icons.vesting}</Text>
              <Text style={styles.emptyText}>No grants to display</Text>
            </View>
          ) : (
            grants.map((grant) => {
              const vestedPercent = (grant.exercisedShares / grant.totalShares) * 100;
              const remainingPercent = 100 - vestedPercent;
              const remainingShares = grant.totalShares - grant.exercisedShares;
              const remainingValue = remainingShares * grant.currentPrice;
              
              return (
                <View key={grant.id} style={styles.card}>
                  <Text style={styles.cardTitle}>{grant.companyName}</Text>
                  <View style={styles.progressRow}>
                    <Text style={styles.progressLabel}>Vested: {vestedPercent.toFixed(1)}%</Text>
                    <Text style={styles.progressLabel}>Remaining: {remainingPercent.toFixed(1)}%</Text>
                  </View>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { width: `${vestedPercent}%` }]} />
                  </View>
                  <Text style={styles.cardDetail}>
                    {remainingShares.toFixed(0)} shares remaining (${remainingValue.toFixed(2)})
                  </Text>
                  <Text style={styles.cardSub}>Vesting: {grant.vestingSchedule} | Period: {grant.vestingPeriod}mo</Text>
                </View>
              );
            })
          )}

          {vestingEvents.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Vesting History</Text>
              {vestingEvents.map((event) => {
                const grant = grants.find((g) => g.id === event.grantId);
                return (
                  <View key={event.id} style={styles.eventCard}>
                    <Text style={styles.eventTitle}>{grant?.companyName || 'Unknown'}</Text>
                    <Text style={styles.eventDate}>{new Date(event.date).toLocaleDateString()}</Text>
                    <Text style={styles.eventShares}>Exercised: {event.sharesExercised} shares</Text>
                    <Text style={styles.eventPrice}>Price: ${event.exercisePrice.toFixed(2)}</Text>
                  </View>
                );
              })}
            </>
          )}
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
  sectionTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary, marginBottom: spacing.lg },
  empty: { alignItems: 'center', paddingVertical: spacing.xxxl },
  emptyIcon: { fontSize: 48, marginBottom: spacing.md },
  emptyText: { fontSize: fontSize.base, color: colors.textSecondary },
  card: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md },
  progressLabel: { fontSize: fontSize.sm, color: colors.textSecondary },
  progressBar: { height: 8, backgroundColor: colors.border, borderRadius: 4, marginTop: spacing.sm },
  progressFill: { height: 8, backgroundColor: colors.success, borderRadius: 4 },
  cardDetail: { fontSize: fontSize.base, fontWeight: '600', color: colors.textPrimary, marginTop: spacing.md },
  cardSub: { fontSize: fontSize.sm, color: colors.textTertiary },
  eventCard: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  eventTitle: { fontSize: fontSize.base, fontWeight: '600', color: colors.textPrimary },
  eventDate: { fontSize: fontSize.sm, color: colors.textSecondary },
  eventShares: { fontSize: fontSize.sm, color: colors.success },
  eventPrice: { fontSize: fontSize.sm, color: colors.textTertiary },
});

export default VestingScreen;
