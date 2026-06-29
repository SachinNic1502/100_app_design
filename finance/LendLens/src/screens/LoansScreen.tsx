import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useLendLensStore } from '../store/lendLensStore';

const LoansScreen = () => {
  const { loans, getTotalLent, getTotalBorrowed, deleteLoan } = useLendLensStore();
  const [filter, setFilter] = useState<'all' | 'lent' | 'borrowed'>('all');
  const [selectedLoan, setSelectedLoan] = useState<any>(null);
  const [showLoanModal, setShowLoanModal] = useState(false);

  const getLoanStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return colors.success;
      case 'overdue':
        return colors.danger;
      case 'completed':
        return colors.completed;
      case 'pending':
        return colors.pending;
      default:
        return colors.textSecondary;
    }
  };

  const getLoanTypeColor = (type: string) => {
    return type === 'lent' ? colors.primary : colors.secondary;
  };

  const handleLoanPress = (loan: any) => {
    setSelectedLoan(loan);
    setShowLoanModal(true);
  };

  const filteredLoans = loans.filter((loan) => {
    if (filter === 'all') return true;
    return loan.type === filter;
  });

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
            <Text style={styles.headerTitle}>My Loans</Text>
            <Text style={styles.headerSubtitle}>Track lending and borrowing</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: colors.card + '40' }]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>{icons.person}</Text>
              </View>
              <Text style={styles.statValue}>${getTotalLent().toFixed(2)}</Text>
              <Text style={styles.statLabel}>Lent</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.card + '40' }]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>{icons.users}</Text>
              </View>
              <Text style={styles.statValue}>${getTotalBorrowed().toFixed(2)}</Text>
              <Text style={styles.statLabel}>Borrowed</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Filter Tabs */}
          <View style={styles.filterContainer}>
            <TouchableOpacity
              style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
              onPress={() => setFilter('all')}
            >
              <Text style={[styles.filterTabText, filter === 'all' && styles.filterTabTextActive]}>
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterTab, filter === 'lent' && styles.filterTabActive]}
              onPress={() => setFilter('lent')}
            >
              <Text style={[styles.filterTabText, filter === 'lent' && styles.filterTabTextActive]}>
                Lent
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterTab, filter === 'borrowed' && styles.filterTabActive]}
              onPress={() => setFilter('borrowed')}
            >
              <Text style={[styles.filterTabText, filter === 'borrowed' && styles.filterTabTextActive]}>
                Borrowed
              </Text>
            </TouchableOpacity>
          </View>

          {/* Loan List */}
          {filteredLoans.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>{icons.handshake}</Text>
              <Text style={styles.emptyTitle}>No loans yet</Text>
              <Text style={styles.emptySubtitle}>
                Tap the Add tab to create your first loan
              </Text>
            </View>
          ) : (
            filteredLoans.map((loan) => (
              <TouchableOpacity
                key={loan.id}
                style={styles.loanCard}
                onPress={() => handleLoanPress(loan)}
              >
                <View style={styles.loanHeader}>
                  <View style={[styles.loanTypeBadge, { backgroundColor: getLoanTypeColor(loan.type) + '20' }]}>
                    <Text style={[styles.loanTypeText, { color: getLoanTypeColor(loan.type) }]}>
                      {loan.type === 'lent' ? 'Lent' : 'Borrowed'}
                    </Text>
                  </View>
                  <View style={[styles.loanStatusBadge, { backgroundColor: getLoanStatusColor(loan.status) + '20' }]}>
                    <Text style={[styles.loanStatusText, { color: getLoanStatusColor(loan.status) }]}>
                      {loan.status.charAt(0).toUpperCase() + loan.status.slice(1)}
                    </Text>
                  </View>
                </View>
                <Text style={styles.loanName}>{loan.name}</Text>
                <Text style={styles.loanContact}>{loan.contactName}</Text>
                <View style={styles.loanDetails}>
                  <View style={styles.loanDetail}>
                    <Text style={styles.loanDetailLabel}>Amount</Text>
                    <Text style={styles.loanDetailValue}>${loan.amount.toFixed(2)}</Text>
                  </View>
                  <View style={styles.loanDetail}>
                    <Text style={styles.loanDetailLabel}>Due</Text>
                    <Text style={styles.loanDetailValue}>
                      {new Date(loan.dueDate).toLocaleDateString()}
                    </Text>
                  </View>
                  <View style={styles.loanDetail}>
                    <Text style={styles.loanDetailLabel}>Paid</Text>
                    <Text style={styles.loanDetailValue}>
                      ${loan.payments.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Loan Details Modal */}
      <Modal
        visible={showLoanModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLoanModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Loan Details</Text>
              <TouchableOpacity onPress={() => setShowLoanModal(false)}>
                <Text style={styles.modalClose}>{icons.delete}</Text>
              </TouchableOpacity>
            </View>

            {selectedLoan && (
              <ScrollView>
                <View style={styles.modalSection}>
                  <View style={[styles.loanTypeBadge, { backgroundColor: getLoanTypeColor(selectedLoan.type) + '20' }]}>
                    <Text style={[styles.loanTypeText, { color: getLoanTypeColor(selectedLoan.type) }]}>
                      {selectedLoan.type === 'lent' ? 'Lent' : 'Borrowed'}
                    </Text>
                  </View>
                  <View style={[styles.loanStatusBadge, { backgroundColor: getLoanStatusColor(selectedLoan.status) + '20' }]}>
                    <Text style={[styles.loanStatusText, { color: getLoanStatusColor(selectedLoan.status) }]}>
                      {selectedLoan.status.charAt(0).toUpperCase() + selectedLoan.status.slice(1)}
                    </Text>
                  </View>
                </View>

                <Text style={styles.modalLoanName}>{selectedLoan.name}</Text>
                <Text style={styles.modalContact}>{selectedLoan.contactName}</Text>
                {selectedLoan.contactPhone && (
                  <Text style={styles.modalPhone}>{selectedLoan.contactPhone}</Text>
                )}

                <View style={styles.modalDetails}>
                  <View style={styles.modalDetail}>
                    <Text style={styles.modalDetailLabel}>Amount</Text>
                    <Text style={styles.modalDetailValue}>${selectedLoan.amount.toFixed(2)}</Text>
                  </View>
                  <View style={styles.modalDetail}>
                    <Text style={styles.modalDetailLabel}>Due Date</Text>
                    <Text style={styles.modalDetailValue}>
                      {new Date(selectedLoan.dueDate).toLocaleDateString()}
                    </Text>
                  </View>
                  <View style={styles.modalDetail}>
                    <Text style={styles.modalDetailLabel}>Paid</Text>
                    <Text style={styles.modalDetailValue}>
                      ${selectedLoan.payments.reduce((sum: number, p: any) => sum + p.amount, 0).toFixed(2)}
                    </Text>
                  </View>
                  <View style={styles.modalDetail}>
                    <Text style={styles.modalDetailLabel}>Remaining</Text>
                    <Text style={styles.modalDetailValue}>
                      ${(selectedLoan.amount - selectedLoan.payments.reduce((sum: number, p: any) => sum + p.amount, 0)).toFixed(2)}
                    </Text>
                  </View>
                </View>

                {selectedLoan.notes && (
                  <View style={styles.modalNotes}>
                    <Text style={styles.modalNotesLabel}>Notes</Text>
                    <Text style={styles.modalNotesText}>{selectedLoan.notes}</Text>
                  </View>
                )}

                {selectedLoan.payments.length > 0 && (
                  <View style={styles.modalPayments}>
                    <Text style={styles.modalPaymentsTitle}>Payment History</Text>
                    {selectedLoan.payments.map((payment: any) => (
                      <View key={payment.id} style={styles.modalPaymentItem}>
                        <View style={styles.modalPaymentLeft}>
                          <Text style={styles.modalPaymentDate}>
                            {new Date(payment.date).toLocaleDateString()}
                          </Text>
                          {payment.notes && (
                            <Text style={styles.modalPaymentNotes}>{payment.notes}</Text>
                          )}
                        </View>
                        <Text style={[styles.modalPaymentAmount, { color: colors.success }]}>
                          ${payment.amount.toFixed(2)}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}

                <TouchableOpacity
                  style={styles.modalDeleteButton}
                  onPress={() => {
                    deleteLoan(selectedLoan.id);
                    setShowLoanModal(false);
                  }}
                >
                  <Text style={styles.modalDeleteButtonText}>{icons.delete} Delete Loan</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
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
  filterContainer: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  filterTab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  filterTabActive: {
    borderBottomColor: colors.primary,
  },
  filterTabText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  filterTabTextActive: {
    color: colors.primary,
    fontWeight: '600',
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
  loanCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusXL,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  loanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  loanTypeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  loanTypeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  loanStatusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  loanStatusText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  loanName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  loanContact: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  loanDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  loanDetail: {
    alignItems: 'center',
  },
  loanDetailLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  loanDetailValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  deleteButton: {
    alignSelf: 'flex-start',
  },
  deleteButtonText: {
    fontSize: fontSize.sm,
    color: colors.danger,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusXL,
    width: '90%',
    maxHeight: '80%',
    padding: spacing.xl,
    ...layout.shadow,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  modalClose: {
    fontSize: 24,
    color: colors.textSecondary,
  },
  modalSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  modalLoanName: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  modalContact: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  modalPhone: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
    marginBottom: spacing.lg,
  },
  modalDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.lg,
  },
  modalDetail: {
    width: '50%',
    marginBottom: spacing.md,
  },
  modalDetailLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  modalDetailValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  modalNotes: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  modalNotesLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  modalNotesText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  modalPayments: {
    marginBottom: spacing.lg,
  },
  modalPaymentsTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  modalPaymentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalPaymentLeft: {
    flex: 1,
  },
  modalPaymentDate: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
  },
  modalPaymentNotes: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  modalPaymentAmount: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
  },
  modalDeleteButton: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  modalDeleteButtonText: {
    fontSize: fontSize.base,
    color: colors.danger,
    fontWeight: '600',
  },
});

export default LoansScreen;
