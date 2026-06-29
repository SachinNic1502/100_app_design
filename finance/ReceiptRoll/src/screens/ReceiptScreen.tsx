import React, { useState, useRef } from 'react';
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

const ReceiptScreen = () => {
  const { receipts, addReceipt } = useReceiptRollStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [merchant, setMerchant] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('other');
  const [isTaxDeductible, setIsTaxDeductible] = useState(false);
  const [notes, setNotes] = useState('');

  const categories: ExpenseCategory[] = [
    'food',
    'transport',
    'shopping',
    'entertainment',
    'healthcare',
    'education',
    'utilities',
    'other',
  ];

  const handleAddReceipt = () => {
    if (!merchant.trim() || !amount) {
      Alert.alert('Error', 'Please fill in merchant and amount');
      return;
    }

    const newReceipt: Omit<Receipt, 'id' | 'createdAt' | 'updatedAt'> = {
      imageUri: '',
      merchant: merchant.trim(),
      amount: parseFloat(amount),
      currency: 'USD',
      date: new Date().toISOString(),
      category,
      isTaxDeductible,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addReceipt(newReceipt);
    setMerchant('');
    setAmount('');
    setCategory('other');
    setIsTaxDeductible(false);
    setNotes('');
    setShowAddModal(false);
  };

  const handleCloseModal = () => {
    setMerchant('');
    setAmount('');
    setCategory('other');
    setIsTaxDeductible(false);
    setNotes('');
    setShowAddModal(false);
  };

  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString()}`;
  };

  const getCategoryColor = (cat: ExpenseCategory) => {
    return colors[cat] || colors.other;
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
            <Text style={styles.headerTitle}>ReceiptRoll</Text>
            <Text style={styles.headerSubtitle}>Digital Receipt Assistant</Text>
          </View>
          
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: colors.card + '25' }]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>{icons.receipt}</Text>
              </View>
              <Text style={styles.statValue}>{receipts.length}</Text>
              <Text style={styles.statLabel}>Receipts</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.card + '25' }]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>{icons.expenses}</Text>
              </View>
              <Text style={styles.statValue}>
                {formatCurrency(receipts.reduce((sum, r) => sum + r.amount, 0))}
              </Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.card + '25' }]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>{icons.tax}</Text>
              </View>
              <Text style={styles.statValue}>
                {receipts.filter((r) => r.isTaxDeductible).length}
              </Text>
              <Text style={styles.statLabel}>Taxable</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Recent Receipts */}
        <View style={styles.content}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Receipts</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {receipts.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconContainer}>
                <Text style={styles.emptyIcon}>{icons.receipt}</Text>
              </View>
              <Text style={styles.emptyTitle}>No receipts yet</Text>
              <Text style={styles.emptySubtitle}>
                Start by adding your first receipt
              </Text>
              <TouchableOpacity 
                style={styles.emptyButton}
                onPress={() => setShowAddModal(true)}
              >
                <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.emptyButtonGradient}>
                  <Text style={styles.emptyButtonText}>Add First Receipt</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
            receipts.slice().reverse().slice(0, 5).map((receipt) => (
              <View key={receipt.id} style={styles.receiptCard}>
                <View style={[styles.receiptLeft, { borderLeftColor: getCategoryColor(receipt.category) }]}>
                  <Text style={styles.receiptDate}>
                    {new Date(receipt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </Text>
                  <Text style={styles.receiptMerchant}>{receipt.merchant}</Text>
                </View>
                <View style={styles.receiptRight}>
                  <Text style={styles.receiptAmount}>{formatCurrency(receipt.amount)}</Text>
                  {receipt.isTaxDeductible && (
                    <View style={styles.deductibleBadge}>
                      <Text style={styles.deductibleBadgeText}>Tax</Text>
                    </View>
                  )}
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity 
        style={styles.floatingAddButton}
        onPress={() => setShowAddModal(true)}
      >
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.floatingAddGradient}>
          <Text style={styles.floatingAddIcon}>{icons.camera}</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Add Receipt Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Receipt</Text>
            <Text style={styles.modalDescription}>Enter receipt details</Text>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Merchant</Text>
              <TextInput
                style={styles.formInput}
                placeholder="e.g., Walmart"
                placeholderTextColor={colors.textTertiary}
                value={merchant}
                onChangeText={setMerchant}
              />
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Amount</Text>
              <TextInput
                style={styles.formInput}
                placeholder="e.g., 25.50"
                placeholderTextColor={colors.textTertiary}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
              />
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Category</Text>
              <View style={styles.categoryGrid}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryOption,
                      category === cat && styles.categoryOptionActive
                    ]}
                    onPress={() => setCategory(cat)}
                  >
                    <Text style={[
                      styles.categoryOptionText,
                      category === cat && styles.categoryOptionTextActive
                    ]}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.formField}>
              <TouchableOpacity 
                style={styles.checkboxRow}
                onPress={() => setIsTaxDeductible(!isTaxDeductible)}
              >
                <View style={[styles.checkbox, isTaxDeductible && styles.checkboxChecked]}>
                  {isTaxDeductible && <Text style={styles.checkIcon}>✓</Text>}
                </View>
                <Text style={styles.checkboxLabel}>Tax Deductible</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Notes (Optional)</Text>
              <TextInput
                style={[styles.formInput, styles.textArea]}
                placeholder="Add any notes..."
                placeholderTextColor={colors.textTertiary}
                multiline
                numberOfLines={3}
                value={notes}
                onChangeText={setNotes}
              />
            </View>
            
            <TouchableOpacity style={styles.modalButton} onPress={handleAddReceipt}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.modalButtonGradient}>
                <Text style={styles.modalButtonText}>Add Receipt</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.modalCancelButton} onPress={handleCloseModal}>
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
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  viewAllText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyIcon: {
    fontSize: 40,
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
    marginBottom: spacing.xl,
  },
  emptyButton: {
    width: '100%',
  },
  emptyButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  emptyButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textOnPrimary,
  },
  receiptCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  receiptLeft: {
    flex: 1,
    borderLeftWidth: 4,
    paddingLeft: spacing.md,
  },
  receiptDate: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  receiptMerchant: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  receiptRight: {
    alignItems: 'flex-end',
  },
  receiptAmount: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  deductibleBadge: {
    backgroundColor: colors.success + '15',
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
  floatingAddButton: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    ...layout.shadow,
  },
  floatingAddGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingAddIcon: {
    fontSize: 24,
    color: colors.textOnPrimary,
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
  formInput: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  categoryOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: '45%',
    alignItems: 'center',
  },
  categoryOptionActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryOptionText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryOptionTextActive: {
    color: colors.textOnPrimary,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkIcon: {
    color: colors.textOnPrimary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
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

export default ReceiptScreen;
