import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useTaxTallyStore from '../store/taxTallyStore';

const DashboardScreen = () => {
  const { getTaxEstimate, getTotalIncome, getTotalDeductions } = useTaxTallyStore();
  const estimate = getTaxEstimate();

  const StatCard = ({ icon, value, label, gradient }: { icon: string; value: string; label: string; gradient: readonly [string, string, ...string[]] }) => (
    <View style={styles.statCard}>
      <LinearGradient colors={gradient} style={styles.statIconContainer}>
        <Text style={styles.statIcon}>{icon}</Text>
      </LinearGradient>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView>
        <LinearGradient colors={['#6366F1', '#818CF8', '#A5B4FC']} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Tax Dashboard</Text>
            <Text style={styles.headerSubtitle}>Your tax estimate at a glance</Text>
            <View style={styles.headerStats}>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>${estimate.totalIncome.toFixed(2)}</Text>
                <Text style={styles.headerStatLabel}>Total Income</Text>
              </View>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>${estimate.estimatedTax.toFixed(2)}</Text>
                <Text style={styles.headerStatLabel}>Estimated Tax</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.statsGrid}>
            <StatCard
              icon={icons.money}
              value={`$${estimate.totalIncome.toFixed(2)}`}
              label="Total Income"
              gradient={['#10B981', '#34D399']}
            />
            <StatCard
              icon={icons.deductions}
              value={`$${estimate.totalDeductions.toFixed(2)}`}
              label="Total Deductions"
              gradient={['#3B82F6', '#60A5FA']}
            />
            <StatCard
              icon={icons.tax}
              value={`$${estimate.estimatedTax.toFixed(2)}`}
              label="Estimated Tax"
              gradient={['#F59E0B', '#FBBF24']}
            />
            <StatCard
              icon={icons.percent}
              value={`$${estimate.remainingTax.toFixed(2)}`}
              label="Remaining Tax"
              gradient={['#EF4444', '#F87171']}
            />
          </View>

          <LinearGradient colors={['#6366F1', '#818CF8', '#A5B4FC']} style={styles.summaryCard}>
            <View style={styles.summaryContent}>
              <View style={styles.summaryLeft}>
                <Text style={styles.summaryTitle}>Quarterly Payment</Text>
                <Text style={styles.summarySubtitle}>Next payment due</Text>
              </View>
              <View style={styles.summaryRight}>
                <Text style={styles.summaryValue}>${estimate.quarterlyPayment.toFixed(2)}</Text>
                <Text style={styles.summaryDate}>Q2 2026</Text>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.insightsCard}>
            <Text style={styles.insightsTitle}>Tax Insights</Text>
            <View style={styles.insightItem}>
              <View style={[styles.insightIndicator, { backgroundColor: colors.success }]} />
              <Text style={styles.insightText}>You're on track with quarterly payments</Text>
            </View>
            <View style={styles.insightItem}>
              <View style={[styles.insightIndicator, { backgroundColor: colors.warning }]} />
              <Text style={styles.insightText}>Consider increasing deductions by 15%</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: spacing.xxxl, paddingBottom: spacing.xxl, paddingHorizontal: spacing.lg },
  headerContent: { alignItems: 'center' },
  headerTitle: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.textOnPrimary, marginBottom: spacing.sm },
  headerSubtitle: { fontSize: fontSize.base, color: colors.textOnPrimary + 'CC', marginBottom: spacing.xl },
  headerStats: { flexDirection: 'row', gap: spacing.xl },
  headerStat: { alignItems: 'center' },
  headerStatValue: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.textOnPrimary },
  headerStatLabel: { fontSize: fontSize.sm, color: colors.textOnPrimary + 'CC' },
  content: { padding: spacing.lg, paddingTop: -spacing.xl },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginBottom: spacing.xl },
  statCard: { 
    backgroundColor: colors.card, 
    borderRadius: dimensions.borderRadiusXXL, 
    padding: spacing.lg, 
    width: '48%', 
    ...layout.shadow,
    alignItems: 'center',
  },
  statIconContainer: { 
    width: 48, 
    height: 48, 
    borderRadius: 24, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: spacing.md 
  },
  statIcon: { fontSize: 24, color: colors.textOnPrimary },
  statValue: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary, marginBottom: spacing.xs },
  statLabel: { fontSize: fontSize.sm, color: colors.textSecondary },
  summaryCard: { 
    borderRadius: dimensions.borderRadiusXXL, 
    padding: spacing.xl, 
    marginBottom: spacing.xl,
    ...layout.shadowLarge,
  },
  summaryContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLeft: { flex: 1 },
  summaryTitle: { fontSize: fontSize.lg, fontWeight: '600', color: colors.textOnPrimary },
  summarySubtitle: { fontSize: fontSize.sm, color: colors.textOnPrimary + 'CC' },
  summaryRight: { alignItems: 'flex-end' },
  summaryValue: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.textOnPrimary },
  summaryDate: { fontSize: fontSize.sm, color: colors.textOnPrimary + 'CC' },
  insightsCard: { 
    backgroundColor: colors.card, 
    borderRadius: dimensions.borderRadiusXXL, 
    padding: spacing.lg,
    ...layout.shadow,
  },
  insightsTitle: { fontSize: fontSize.lg, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.lg },
  insightItem: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  insightIndicator: { width: 8, height: 8, borderRadius: 4, marginRight: spacing.md },
  insightText: { fontSize: fontSize.base, color: colors.textSecondary, flex: 1 },
});

export default DashboardScreen;
