import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useReceiptRollStore, Receipt, ExpenseCategory } from '../store/receiptRollStore';

const ExpensesScreen = () => {
  const { receipts, updateReceipt, deleteReceipt, analytics } = useReceiptRollStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | 'all'>('all');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);

  const categories: (ExpenseCategory | 'all')[] = [
    'all',
    'food',
    'transport',
    'shopping',
    'entertainment',
    'healthcare',
    'education',
    'utilities',
    'other',
  ];

  const filteredReceipts = receipts.filter((receipt) => {
    const matchesSearch = receipt.merchant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || receipt.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleReceiptPress = (receipt: Receipt) => {
    setSelectedReceipt(receipt);
    setShowDetailModal(true);
  };

  const handleDeleteReceipt = (id: string) => {
    Alert.alert(
      'Delete Receipt',
      'Are you sure you want to delete this receipt?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteReceipt(id);
            setShowDetailModal(false);
          },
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

  const getCategoryIcon = (cat: ExpenseCategory) => {
    return icons[cat] || icons.other;
  };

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
            <Text style={styles.headerTitle}>Expenses</Text>
            <Text style={styles.headerSubtitle}>Track and manage your spending</Text>
          </View>
          
          <View style={styles.overviewRow}>
            <View style={styles.overviewCard}>
              <Text style={styles.overviewIcon}>{icons.expenses}</Text>
              <Text style={styles.overviewValue}>{formatCurrency(analytics.totalExpenses)}</Text>
              <Text style={styles.overviewLabel}>Total Spent</Text>
            </View>
            <View style={styles.overviewCard}>
              <Text style={styles.overviewIcon}>{icons.tax}</Text>
              <Text style={[styles.overviewValue, { color: colors.textOnPrimary }]}>
                {formatCurrency(analytics.taxDeductibleTotal)}
              </Text>
              <Text style={styles.overviewLabel}>Tax Deductible</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Search Input */}
          <View style={styles.searchSection}>
            <View style={styles.searchInputWrapper}>
              <Text style={styles.searchInputIcon}>{icons.search}</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search expenses..."
                placeholderTextColor={colors.textTertiary}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              <TouchableOpacity 
                style={styles.filterButton}
                onPress={() => setShowFilterModal(true)}
              >
                <Text style={styles.filterIcon}>{icons.filter}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Category Pills */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categorySection}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryPill,
                  selectedCategory === category && styles.categoryPillActive
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[
                  styles.categoryPillText,
                  selectedCategory === category && styles.categoryPillTextActive
                ]}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Expense List */}
          <View style={styles.expenseList}>
            {filteredReceipts.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.expenses}</Text>
                <Text style={styles.emptyTitle}>No expenses found</Text>
                <Text style={styles.emptySubtitle}>
                  {searchQuery || selectedCategory !== 'all' 
                    ? 'Try adjusting your search or filter' 
                    : 'Start by adding receipts'}
                </Text>
              </View>
            ) : (
              filteredReceipts.slice().reverse().map((receipt) => (
                <TouchableOpacity
                  key={receipt.id}
                  style={styles.expenseCard}
                  onPress={() => handleReceiptPress(receipt)}
                >
                  <View style={[styles.expenseLeft, { borderLeftColor: getCategoryColor(receipt.category) }]}>
                    <Text style={styles.expenseDate}>
                      {new Date(receipt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </Text>
                    <Text style={styles.expenseMerchant}>{receipt.merchant}</Text>
                    <Text style={styles.expenseCategory}>
                      {receipt.category.charAt(0).toUpperCase() + receipt.category.slice(1)}
                    </Text>
                  </View>
                  <View style={styles.expenseRight}>
                    <Text style={styles.expenseAmount}>{formatCurrency(receipt.amount)}</Text>
                    {receipt.isTaxDeductible && (
                      <View style={styles.deductibleBadge}>
                        <Text style={styles.deductibleBadgeText}>Tax</Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        </View>
      </ScrollView>

      {/* Receipt Detail Modal */}
      <Modal
        visible={showDetailModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowDetailModal(false)}
      >
        {selectedReceipt && (
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <View style={[styles.modalIcon, { backgroundColor: getCategoryColor(selectedReceipt.category) + '20' }]}>
                  <Text style={[styles.modalIconText, { color: getCategoryColor(selectedReceipt.category) }]}>
                    {getCategoryIcon(selectedReceipt.category)}
                  </Text>
                </View>
                <View style={styles.modalHeaderInfo}>
                  <Text style={styles.modalTitle}>{selectedReceipt.merchant}</Text>
                  <Text style={styles.modalSubtitle}>
                    {new Date(selectedReceipt.date).toLocaleDateString()}
                  </Text>
                </View>
              </View>

              <View style={styles.modalAmount}>
                <Text style={styles.modalAmountValue}>{formatCurrency(selectedReceipt.amount)}</Text>
                {selectedReceipt.isTaxDeductible && (
                  <View style={styles.deductibleTag}>
                    <Text style={styles.deductibleTagText}>Tax Deductible</Text>
                  </View>
                )}
              </View>

              <View style={styles.modalDetails}>
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Category</Text>
                  <Text style={styles.modalDetailValue}>
                    {selectedReceipt.category.charAt(0).toUpperCase() + selectedReceipt.category.slice(1)}
                  </Text>
                </View>
                {selectedReceipt.notes && (
                  <View style={styles.modalDetailRow}>
                    <Text style={styles.modalDetailLabel}>Notes</Text>
                    <Text style={styles.modalDetailValue}>{selectedReceipt.notes}</Text>
                  </View>
                )}
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Added</Text>
                  <Text style={styles.modalDetailValue}>
                    {new Date(selectedReceipt.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDeleteReceipt(selectedReceipt.id)}
              >
                <Text style={styles.deleteButtonText}>{icons.delete} Delete Receipt</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowDetailModal(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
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
  overviewRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  overviewCard: {
    flex: 1,
    backgroundColor: colors.card + '20',
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  overviewIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  overviewValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  overviewLabel: {
    fontSize: fontSize.xs,
    color: colors.textOnPrimary + 'CC',
    marginTop: spacing.xs,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  searchSection: {
    marginBottom: spacing.lg,
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInputIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
    color: colors.textSecondary,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
  },
  filterButton: {
    padding: spacing.sm,
  },
  filterIcon: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  categorySection: {
    marginBottom: spacing.lg,
  },
  categoryPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusLarge,
    backgroundColor: colors.card,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryPillText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryPillTextActive: {
    color: colors.textOnPrimary,
  },
  expenseList: {
    gap: spacing.md,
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
  expenseCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  expenseLeft: {
    flex: 1,
    borderLeftWidth: 4,
    paddingLeft: spacing.md,
  },
  expenseDate: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  expenseMerchant: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  expenseCategory: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  expenseRight: {
    alignItems: 'flex-end',
  },
  expenseAmount: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  deductibleBadge: {
    backgroundColor: colors.success + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
    marginTop: spacing.xs,
  },
  deductibleBadgeText: {
    fontSize: fontSize.xs,
    color: colors.success,
    fontWeight: '600',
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
    maxHeight: '80%',
    ...layout.shadow,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  modalIconText: {
    fontSize: 24,
  },
  modalHeaderInfo: {
    flex: 1,
  },
  modalTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  modalSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  modalAmount: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalAmountValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  deductibleTag: {
    backgroundColor: colors.success + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
    marginTop: spacing.sm,
  },
  deductibleTagText: {
    fontSize: fontSize.sm,
    color: colors.success,
    fontWeight: '600',
  },
  modalDetails: {
    marginBottom: spacing.xl,
  },
  modalDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalDetailLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  modalDetailValue: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  deleteButton: {
    backgroundColor: colors.danger + '10',
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  deleteButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.danger,
  },
  closeButton: {
    padding: spacing.md,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});

export default ExpensesScreen;
