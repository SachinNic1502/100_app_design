import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useReceiptRollStore, ExpenseCategory } from '../store/receiptRollStore';

const TaxReportScreen = () => {
  const { receipts, taxReports, generateTaxReport, deleteTaxReport, analytics } = useReceiptRollStore();
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedPeriod, setSelectedPeriod] = useState<'Q1' | 'Q2' | 'Q3' | 'Q4' | 'annual'>('annual');

  const years = [2026, 2025, 2024];
  const periods: ('Q1' | 'Q2' | 'Q3' | 'Q4' | 'annual')[] = ['Q1', 'Q2', 'Q3', 'Q4', 'annual'];

  const handleGenerateReport = () => {
    const report = generateTaxReport(selectedYear, selectedPeriod);
    setShowGenerateModal(false);
    Alert.alert('Success', `Tax report for ${selectedYear} ${selectedPeriod} generated successfully!`);
  };

  const handleDeleteReport = (id: string) => {
    Alert.alert(
      'Delete Report',
      'Are you sure you want to delete this tax report?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTaxReport(id),
        },
      ]
    );
  };

  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  const getCategoryColor = (cat: ExpenseCategory) => {
    return colors[cat] || colors.other;
  };

  const getCategoryLabel = (cat: ExpenseCategory) => {
    return cat.charAt(0).toUpperCase() + cat.slice(1);
  };

  const currentYear = new Date().getFullYear();
  const currentQuarter = Math.floor((new Date().getMonth() + 3) / 3);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with gradient */}
        <LinearGradient 
          colors={[colors.primary, colors.primaryDark]} 
          style={styles.headerGradient}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Tax Reports</Text>
            <Text style={styles.headerSubtitle}>Organize expenses for tax filing</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.tax}</Text>
              <Text style={styles.summaryValue}>{formatCurrency(analytics.taxDeductibleTotal)}</Text>
              <Text style={styles.summaryLabel}>Deductible</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.chart}</Text>
              <Text style={styles.summaryValue}>{receipts.length}</Text>
              <Text style={styles.summaryLabel}>Receipts</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.calendar}</Text>
              <Text style={styles.summaryValue}>{taxReports.length}</Text>
              <Text style={styles.summaryLabel}>Reports</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Generate Report Button */}
          <TouchableOpacity 
            style={styles.generateButton}
            onPress={() => setShowGenerateModal(true)}
          >
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.generateButtonGradient}>
              <Text style={styles.generateButtonText}>{icons.add} Generate Report</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Reports List */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Generated Reports</Text>
          </View>

          {taxReports.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>{icons.report}</Text>
              <Text style={styles.emptyTitle}>No tax reports yet</Text>
              <Text style={styles.emptySubtitle}>
                Generate your first report to organize expenses
              </Text>
            </View>
          ) : (
            taxReports.slice().reverse().map((report) => (
              <TouchableOpacity
                key={report.id}
                style={styles.reportCard}
                onPress={() => {}}
              >
                <View style={styles.reportHeader}>
                  <View style={styles.reportYear}>
                    <Text style={styles.reportYearText}>{report.year}</Text>
                  </View>
                  <View style={styles.reportPeriod}>
                    <Text style={styles.reportPeriodText}>{report.period}</Text>
                  </View>
                </View>

                <View style={styles.reportBody}>
                  <View style={styles.reportStat}>
                    <Text style={styles.reportStatLabel}>Total Expenses</Text>
                    <Text style={styles.reportStatValue}>{formatCurrency(report.totalExpenses)}</Text>
                  </View>
                  <View style={styles.reportStat}>
                    <Text style={styles.reportStatLabel}>Tax Deductible</Text>
                    <Text style={[styles.reportStatValue, { color: colors.success }]}>
                      {formatCurrency(report.taxDeductibleExpenses)}
                    </Text>
                  </View>
                </View>

                <View style={styles.reportFooter}>
                  <Text style={styles.reportReceiptCount}>{report.receiptCount} receipts</Text>
                  <Text style={styles.reportDate}>
                    {new Date(report.generatedAt).toLocaleDateString()}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.deleteReportButton}
                  onPress={() => handleDeleteReport(report.id)}
                >
                  <Text style={styles.deleteReportIcon}>{icons.delete}</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          )}

          {/* Category Breakdown */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Category Breakdown</Text>
          </View>

          <View style={styles.categoryBreakdown}>
            {Object.entries(analytics.recentReceipts.reduce((acc, receipt) => {
              acc[receipt.category] = (acc[receipt.category] || 0) + receipt.amount;
              return acc;
            }, {} as Record<ExpenseCategory, number>)).map(([category, amount]) => (
              <View key={category} style={styles.categoryRow}>
                <View style={styles.categoryRowLeft}>
                  <View style={[styles.categoryDot, { backgroundColor: getCategoryColor(category as ExpenseCategory) }]} />
                  <Text style={styles.categoryName}>{getCategoryLabel(category as ExpenseCategory)}</Text>
                </View>
                <Text style={styles.categoryAmount}>{formatCurrency(amount)}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Generate Report Modal */}
      <Modal
        visible={showGenerateModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowGenerateModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Generate Tax Report</Text>
            <Text style={styles.modalDescription}>Select year and period</Text>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Year</Text>
              <View style={styles.yearButtons}>
                {years.map((year) => (
                  <TouchableOpacity
                    key={year}
                    style={[
                      styles.yearButton,
                      selectedYear === year && styles.yearButtonActive
                    ]}
                    onPress={() => setSelectedYear(year)}
                  >
                    <Text style={[
                      styles.yearButtonText,
                      selectedYear === year && styles.yearButtonTextActive
                    ]}>
                      {year}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Period</Text>
              <View style={styles.periodButtons}>
                {periods.map((period) => (
                  <TouchableOpacity
                    key={period}
                    style={[
                      styles.periodButton,
                      selectedPeriod === period && styles.periodButtonActive
                    ]}
                    onPress={() => setSelectedPeriod(period)}
                  >
                    <Text style={[
                      styles.periodButtonText,
                      selectedPeriod === period && styles.periodButtonTextActive
                    ]}>
                      {period}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <TouchableOpacity style={styles.modalButton} onPress={handleGenerateReport}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.modalButtonGradient}>
                <Text style={styles.modalButtonText}>Generate Report</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.modalCancelButton} onPress={() => setShowGenerateModal(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryCard: {
    flex: 1,
    backgroundColor: colors.card + '20',
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.md,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
  },
  summaryIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  summaryValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  summaryLabel: {
    fontSize: fontSize.xs,
    color: colors.textOnPrimary + 'CC',
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  generateButton: {
    marginBottom: spacing.lg,
  },
  generateButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  generateButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textOnPrimary,
  },
  sectionHeader: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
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
  reportCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  reportHeader: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  reportYear: {
    backgroundColor: colors.primary + '10',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  reportYearText: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.primary,
  },
  reportPeriod: {
    backgroundColor: colors.secondary + '10',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  reportPeriodText: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  reportBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  reportStat: {
    flex: 1,
  },
  reportStatLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  reportStatValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  reportFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  reportReceiptCount: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  reportDate: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  deleteReportButton: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
    padding: spacing.sm,
  },
  deleteReportIcon: {
    fontSize: 16,
    color: colors.danger,
  },
  categoryBreakdown: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    ...layout.shadow,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoryRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  categoryName: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
  },
  categoryAmount: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    margin: spacing.lg,
    ...layout.shadow,
  },
  modalTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  modalDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  formField: {
    marginBottom: spacing.lg,
  },
  formLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  yearButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  yearButton: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  yearButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  yearButtonText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  yearButtonTextActive: {
    color: colors.textOnPrimary,
  },
  periodButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  periodButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  periodButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  periodButtonText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: colors.textOnPrimary,
  },
  modalButton: {
    marginBottom: spacing.md,
  },
  modalButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textOnPrimary,
  },
  modalCancelButton: {
    padding: spacing.md,
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});

export default TaxReportScreen;
