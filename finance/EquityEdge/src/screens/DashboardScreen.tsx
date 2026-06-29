import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import useEquityEdgeStore from '../store/equityEdgeStore';

const DashboardScreen = () => {
  const { getPortfolioSummary, grants } = useEquityEdgeStore();
  const summary = getPortfolioSummary();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryLight, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>Equity Portfolio</Text>
          <Text style={styles.headerSubtitle}>Track your stock options and RSUs</Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icons.stock}</Text>
            <Text style={styles.statValue}>${summary.totalValue.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Total Value</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icons.grants}</Text>
            <Text style={styles.statValue}>{summary.totalGrants}</Text>
            <Text style={styles.statLabel}>Total Grants</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icons.vested}</Text>
            <Text style={styles.statValue}>{summary.totalVested.toFixed(0)}</Text>
            <Text style={styles.statLabel}>Vested Shares</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icons.unvested}</Text>
            <Text style={styles.statValue}>{summary.totalUnvested.toFixed(0)}</Text>
            <Text style={styles.statLabel}>Unvested Shares</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Potential Gain</Text>
            <Text style={[styles.summaryValue, summary.potentialGain >= 0 ? styles.positive : styles.negative]}>
              ${summary.potentialGain.toFixed(2)}
            </Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Exercised Value</Text>
            <Text style={styles.summaryValue}>${summary.totalExercisedValue.toFixed(2)}</Text>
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
  positive: { color: colors.success },
  negative: { color: colors.danger },
});

export default DashboardScreen;
