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

const BudgetScreen = ({ navigation }) => {
  const { budgets, profile, updateBudget, getBudgetProgress } = useFinanceStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [newLimit, setNewLimit] = useState('');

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

  const openEditModal = (budget) => {
    setSelectedBudget(budget);
    setNewLimit(budget.limit.toString());
    setModalVisible(true);
  };

  const handleUpdateBudget = () => {
    // Validation
    if (!newLimit.trim()) {
      Alert.alert('Error', 'Please enter a budget limit');
      return;
    }

    const limit = parseFloat(newLimit);
    if (isNaN(limit) || limit <= 0) {
      Alert.alert('Error', 'Please enter a valid amount greater than 0');
      return;
    }

    if (limit < selectedBudget.spent) {
      Alert.alert('Error', `Budget limit cannot be less than current spending (¥${selectedBudget.spent.toFixed(2)})`);
      return;
    }

    updateBudget(selectedBudget.id, { limit: limit });
    setModalVisible(false);
    setSelectedBudget(null);
    setNewLimit('');
    
    Alert.alert('Success', 'Budget updated successfully!');
  };

  const getTotalBudget = () => {
    return budgets.reduce((sum, budget) => sum + budget.limit, 0);
  };

  const getTotalSpent = () => {
    return budgets.reduce((sum, budget) => sum + budget.spent, 0);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.budget}</Text>
            <Text style={styles.headerTitle}>Budget</Text>
            <Text style={styles.headerSubtitle}>Manage your spending limits</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Overall Budget Overview */}
          <View style={styles.overviewCard}>
            <Text style={styles.overviewTitle}>{icons.chart} Monthly Budget</Text>
            <View style={styles.overviewStats}>
              <View style={styles.overviewStat}>
                <Text style={styles.overviewLabel}>Total Budget</Text>
                <Text style={styles.overviewValue}>{profile.currency}{getTotalBudget().toFixed(2)}</Text>
              </View>
              <View style={styles.overviewStatDivider} />
              <View style={styles.overviewStat}>
                <Text style={styles.overviewLabel}>Total Spent</Text>
                <Text style={styles.overviewValue}>{profile.currency}{getTotalSpent().toFixed(2)}</Text>
              </View>
              <View style={styles.overviewStatDivider} />
              <View style={styles.overviewStat}>
                <Text style={styles.overviewLabel}>Remaining</Text>
                <Text style={[
                  styles.overviewValue,
                  (getTotalBudget() - getTotalSpent()) < 0 && styles.negativeValue
                ]}>
                  {profile.currency}{(getTotalBudget() - getTotalSpent()).toFixed(2)}
                </Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View style={[
                styles.progressFill,
                { width: `${Math.min((getTotalSpent() / getTotalBudget()) * 100, 100)}%` }
              ]} />
            </View>
            <Text style={styles.overviewSubtext}>
              {Math.min((getTotalSpent() / getTotalBudget()) * 100, 100).toFixed(1)}% of monthly budget used
            </Text>
          </View>

          {/* Budget Categories */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category Budgets</Text>
            {budgets.map((budget) => {
              const progress = getBudgetProgress(budget.id);
              const remaining = budget.limit - budget.spent;
              return (
                <TouchableOpacity
                  key={budget.id}
                  style={styles.budgetCard}
                  onPress={() => openEditModal(budget)}
                >
                  <View style={styles.budgetHeader}>
                    <View style={styles.budgetIconContainer}>
                      <Text style={styles.budgetIcon}>{budget.icon}</Text>
                    </View>
                    <View style={styles.budgetInfo}>
                      <Text style={styles.budgetName}>{budget.name}</Text>
                      <Text style={styles.budgetSubtext}>
                        {profile.currency}{budget.spent.toFixed(2)} / {profile.currency}{budget.limit.toFixed(2)}
                      </Text>
                    </View>
                    <Text style={[
                      styles.budgetRemaining,
                      remaining < 0 && styles.negativeValue
                    ]}>
                      {remaining >= 0 ? '+' : ''}{profile.currency}{remaining.toFixed(2)}
                    </Text>
                  </View>
                  <View style={styles.budgetProgressBar}>
                    <View style={[
                      styles.budgetProgressFill,
                      { 
                        width: `${Math.min(progress, 100)}%`,
                        backgroundColor: progress > 90 ? colors.error : progress > 75 ? colors.warning : colors.primary
                      }
                    ]} />
                  </View>
                  <Text style={[
                    styles.budgetProgressText,
                    progress > 90 && styles.warningText
                  ]}>
                    {progress.toFixed(0)}% used
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Budget Tips */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>{icons.tip} Budget Tips</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Review your budget weekly to stay on track</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Adjust limits based on your actual spending patterns</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Set realistic targets you can achieve</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Track every expense to see where money goes</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Edit Budget Modal */}
      <Modal visible={modalVisible} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Budget</Text>
            <TouchableOpacity onPress={handleUpdateBudget}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {selectedBudget && (
              <View style={styles.formSection}>
                <View style={[styles.budgetIconLarge, { backgroundColor: selectedBudget.color + '20' }]}>
                  <Text style={styles.budgetIconLargeText}>{selectedBudget.icon}</Text>
                </View>
                <Text style={styles.formLabel}>{selectedBudget.name}</Text>
                <Text style={styles.formSubtext}>Current: {profile.currency}{selectedBudget.limit.toFixed(2)}</Text>
                <Text style={styles.formSubtext}>Spent: {profile.currency}{selectedBudget.spent.toFixed(2)}</Text>
                
                <View style={styles.formSection}>
                  <Text style={styles.formLabel}>New Monthly Limit</Text>
                  <TextInput
                    style={styles.formInput}
                    value={newLimit}
                    onChangeText={setNewLimit}
                    placeholder="Enter new limit"
                    keyboardType="numeric"
                  />
                </View>
              </View>
            )}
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
  overviewCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadowLarge,
  },
  overviewTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  overviewStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  overviewStat: {
    alignItems: 'center',
  },
  overviewStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },
  overviewLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  overviewValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
  },
  negativeValue: {
    color: colors.expense,
  },
  progressBar: {
    height: 10,
    backgroundColor: colors.border,
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  overviewSubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  budgetCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  budgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  budgetIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  budgetIcon: {
    fontSize: 24,
  },
  budgetInfo: {
    flex: 1,
  },
  budgetName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  budgetSubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  budgetRemaining: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.success,
  },
  budgetProgressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  budgetProgressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  budgetProgressText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  warningText: {
    color: colors.warning,
  },
  tipsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  tipsTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  tipBullet: {
    fontSize: fontSize.lg,
    color: colors.primary,
    marginRight: spacing.sm,
    lineHeight: 24,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 24,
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
  budgetIconLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  budgetIconLargeText: {
    fontSize: 40,
  },
  formLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  formSubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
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
});

export default BudgetScreen;
