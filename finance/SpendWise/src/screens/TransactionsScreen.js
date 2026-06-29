import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Modal,
  TextInput,
  Alert,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useFinanceStore from '../store/financeStore';
import { categories } from '../store/financeStore';

const TransactionsScreen = ({ navigation }) => {
  const { transactions, profile, addTransaction, deleteTransaction } = useFinanceStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    type: 'expense',
    category: 'food',
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const openAddModal = () => {
    setFormData({
      name: '',
      amount: '',
      type: 'expense',
      category: 'food',
    });
    setModalVisible(true);
  };

  const handleAddTransaction = () => {
    // Validation
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter a transaction name');
      return;
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (!formData.category) {
      Alert.alert('Error', 'Please select a category');
      return;
    }

    const categoryData = categories.find(c => c.id === formData.category);
    const transactionData = {
      name: formData.name.trim(),
      amount: parseFloat(formData.amount),
      type: formData.type,
      category: formData.category,
      icon: categoryData?.icon || icons.receipt,
      color: categoryData?.color || colors.textSecondary,
    };

    addTransaction(transactionData);
    
    // Reset form and close modal
    setFormData({
      name: '',
      amount: '',
      type: 'expense',
      category: 'food',
    });
    setModalVisible(false);
    
    Alert.alert('Success', 'Transaction added successfully!');
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Transaction',
      'Are you sure you want to delete this transaction?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTransaction(id),
        },
      ]
    );
  };

  const getFilteredTransactions = () => {
    if (filterType === 'all') {
      return transactions;
    }
    return transactions.filter(t => t.type === filterType);
  };

  const handleFilterChange = (type) => {
    setFilterType(type);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.transactions}</Text>
            <Text style={styles.headerTitle}>Transactions</Text>
            <Text style={styles.headerSubtitle}>Track your spending</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Add Transaction Button */}
          <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
            <Text style={styles.addIcon}>{icons.add}</Text>
            <Text style={styles.addText}>Add Transaction</Text>
          </TouchableOpacity>

          {/* Filter Tabs */}
          <View style={styles.filterTabs}>
            <TouchableOpacity 
              style={[styles.filterTab, filterType === 'all' && styles.filterTabActive]}
              onPress={() => handleFilterChange('all')}
            >
              <Text style={[styles.filterTabText, filterType === 'all' && styles.filterTabTextActive]}>All</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterTab, filterType === 'income' && styles.filterTabActive]}
              onPress={() => handleFilterChange('income')}
            >
              <Text style={[styles.filterTabText, filterType === 'income' && styles.filterTabTextActive]}>Income</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.filterTab, filterType === 'expense' && styles.filterTabActive]}
              onPress={() => handleFilterChange('expense')}
            >
              <Text style={[styles.filterTabText, filterType === 'expense' && styles.filterTabTextActive]}>Expense</Text>
            </TouchableOpacity>
          </View>

          {/* Transactions List */}
          <View style={styles.section}>
            {getFilteredTransactions().length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.receipt}</Text>
                <Text style={styles.emptyText}>
                  {filterType === 'all' ? 'No transactions yet' : `No ${filterType} transactions yet`}
                </Text>
                <Text style={styles.emptySubtext}>
                  {filterType === 'all' ? 'Add your first transaction to start tracking' : 'Try changing the filter'}
                </Text>
              </View>
            ) : (
              getFilteredTransactions().map((transaction) => {
                const categoryData = categories.find(c => c.id === transaction.category);
                return (
                  <TouchableOpacity
                    key={transaction.id}
                    style={styles.transactionItem}
                    onLongPress={() => handleDelete(transaction.id)}
                  >
                    <View style={[
                      styles.transactionIcon,
                      { backgroundColor: categoryData?.color + '20' || colors.primary + '20' }
                    ]}>
                      <Text style={styles.transactionIconText}>{categoryData?.icon || icons.receipt}</Text>
                    </View>
                    <View style={styles.transactionInfo}>
                      <Text style={styles.transactionName}>{transaction.name}</Text>
                      <Text style={styles.transactionCategory}>{categoryData?.name || 'Other'}</Text>
                      <Text style={styles.transactionDate}>{formatDate(transaction.date)}</Text>
                    </View>
                    <Text style={[
                      styles.transactionAmount,
                      transaction.type === 'income' ? styles.incomeAmount : styles.expenseAmount
                    ]}>
                      {transaction.type === 'income' ? '+' : '-'}{profile.currency}{transaction.amount.toFixed(2)}
                    </Text>
                  </TouchableOpacity>
                );
              })
            )}
          </View>
        </Animated.View>
      </ScrollView>

      {/* Add Transaction Modal */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add Transaction</Text>
            <TouchableOpacity onPress={handleAddTransaction}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Transaction Type</Text>
              <View style={styles.typeSelector}>
                <TouchableOpacity
                  style={[
                    styles.typeOption,
                    formData.type === 'expense' && styles.typeOptionActive
                  ]}
                  onPress={() => setFormData({ ...formData, type: 'expense' })}
                >
                  <Text style={[
                    styles.typeOptionText,
                    formData.type === 'expense' && styles.typeOptionTextActive
                  ]}>Expense</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.typeOption,
                    formData.type === 'income' && styles.typeOptionActive
                  ]}
                  onPress={() => setFormData({ ...formData, type: 'income' })}
                >
                  <Text style={[
                    styles.typeOptionText,
                    formData.type === 'income' && styles.typeOptionTextActive
                  ]}>Income</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Name</Text>
              <TextInput
                style={styles.formInput}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholder="e.g., Grocery shopping"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Amount</Text>
              <TextInput
                style={styles.formInput}
                value={formData.amount}
                onChangeText={(text) => setFormData({ ...formData, amount: text })}
                placeholder="0.00"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Category</Text>
              <ScrollView style={styles.categoryScroll} horizontal showsHorizontalScrollIndicator={false}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    style={[
                      styles.categoryChip,
                      formData.category === category.id && styles.categoryChipActive
                    ]}
                    onPress={() => setFormData({ ...formData, category: category.id })}
                  >
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <Text style={[
                      styles.categoryName,
                      formData.category === category.id && styles.categoryNameActive
                    ]}>{category.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  addIcon: {
    fontSize: 20,
    color: colors.surface,
    marginRight: spacing.sm,
  },
  addText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.surface,
  },
  filterTabs: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xs,
  },
  filterTab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: dimensions.borderRadius,
  },
  filterTabActive: {
    backgroundColor: colors.primary + '15',
  },
  filterTabText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  section: {
    marginBottom: spacing.lg,
  },
  emptyState: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  transactionIconText: {
    fontSize: 24,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  transactionCategory: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  transactionDate: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  transactionAmount: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
  },
  incomeAmount: {
    color: colors.income,
  },
  expenseAmount: {
    color: colors.expense,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  cancelText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  modalTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  saveText: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: spacing.lg,
  },
  formSection: {
    marginBottom: spacing.lg,
  },
  formLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  typeOption: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  typeOptionActive: {
    backgroundColor: colors.primary + '15',
    borderColor: colors.primary,
  },
  typeOptionText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  typeOptionTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  formInput: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryScroll: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    backgroundColor: colors.primary + '15',
    borderColor: colors.primary,
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  categoryName: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  categoryNameActive: {
    color: colors.primary,
    fontWeight: '600',
  },
});

export default TransactionsScreen;
