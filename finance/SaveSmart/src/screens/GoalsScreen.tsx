import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
  TextInput,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useSaveSmartStore, { SavingsGoal } from '../store/saveSmartStore';

const GoalsScreen = ({ navigation }: any) => {
  const { goals, addGoal, updateGoal, deleteGoal, addContribution } = useSaveSmartStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [goalName, setGoalName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [modalCategory, setModalCategory] = useState<'house' | 'car' | 'vacation' | 'education' | 'emergency' | 'retirement' | 'wedding' | 'gift' | 'other'>('house');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const categories: ('all' | 'house' | 'car' | 'vacation' | 'education' | 'emergency' | 'retirement' | 'wedding' | 'gift' | 'other')[] = ['all', 'house', 'car', 'vacation', 'education', 'emergency', 'retirement', 'wedding', 'gift', 'other'];

  const filteredGoals = goals.filter((goal) => {
    const matchesSearch = goal.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || goal.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatCurrency = (amount: number) => {
    return `$${amount.toLocaleString()}`;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'house': return colors.primary;
      case 'car': return colors.secondary;
      case 'vacation': return colors.accent;
      case 'education': return colors.investment;
      case 'emergency': return colors.danger;
      case 'retirement': return colors.savings;
      case 'wedding': return colors.accent;
      case 'gift': return colors.growth;
      default: return colors.primary;
    }
  };

  const handleAddContribution = (id: string) => {
    addContribution(id, 100);
  };

  const handleCreateGoal = () => {
    if (goalName.trim() && targetAmount) {
      const newGoal: Omit<SavingsGoal, 'id'> = {
        name: goalName.trim(),
        targetAmount: parseFloat(targetAmount),
        currentAmount: 0,
        category: modalCategory,
        icon: icons.goals,
        currency: 'USD',
        targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        isCompleted: false,
        autoContribution: false,
        contributionAmount: 100,
        contributionFrequency: 'monthly',
      };
      addGoal(newGoal);
      setGoalName('');
      setTargetAmount('');
      setModalCategory('house');
      setShowAddModal(false);
    }
  };

  const handleCloseModal = () => {
    setGoalName('');
    setTargetAmount('');
    setModalCategory('house');
    setShowAddModal(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Savings Goals</Text>
            <Text style={styles.headerSubtitle}>{goals.length} goals to achieve</Text>
          </View>
          
          {/* Stats Cards */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{goals.filter((g) => !g.isCompleted).length}</Text>
              <Text style={styles.statLabel}>Active</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{goals.filter((g) => g.isCompleted).length}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{goals.filter((g) => g.autoContribution).length}</Text>
              <Text style={styles.statLabel}>Auto-Save</Text>
            </View>
          </View>
        </View>

        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Search Input */}
          <View style={styles.searchSection}>
            <View style={styles.searchInputWrapper}>
              <Text style={styles.searchInputIcon}>{icons.search}</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search your goals..."
                placeholderTextColor={colors.textTertiary}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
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

          {/* Goals Grid */}
          <View style={styles.goalsGrid}>
            {filteredGoals.map((goal) => {
              const progressPercent = (goal.currentAmount / goal.targetAmount) * 100;
              const categoryColor = getCategoryColor(goal.category);
              
              return (
                <TouchableOpacity 
                  key={goal.id} 
                  style={styles.goalGridCard}
                >
                  {/* Goal Header */}
                  <View style={[styles.goalCardHeader, { backgroundColor: categoryColor + '15' }]}>
                    <View style={[styles.goalCardIcon, { backgroundColor: categoryColor }]}>
                      <Text style={styles.goalCardIconText}>{goal.icon}</Text>
                    </View>
                    <View style={styles.goalCardProgress}>
                      <Text style={[styles.goalCardProgressPercent, { color: categoryColor }]}>
                        {Math.round(progressPercent)}%
                      </Text>
                    </View>
                  </View>

                  {/* Goal Body */}
                  <View style={styles.goalCardBody}>
                    <Text style={styles.goalCardName}>{goal.name}</Text>
                    <Text style={styles.goalCardAmount}>
                      {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                    </Text>
                    
                    {/* Progress Bar */}
                    <View style={styles.goalCardProgressBar}>
                      <View 
                        style={[
                          styles.goalCardProgressFill, 
                          { width: `${progressPercent}%`, backgroundColor: categoryColor }
                        ]} 
                      />
                    </View>

                    {/* Goal Footer */}
                    <View style={styles.goalCardFooter}>
                      <View style={[
                        styles.goalCardBadge,
                        goal.autoContribution && { backgroundColor: colors.success + '20' }
                      ]}>
                        <Text style={[
                          styles.goalCardBadgeText,
                          goal.autoContribution && { color: colors.success }
                        ]}>
                          {goal.autoContribution ? 'Auto' : 'Manual'}
                        </Text>
                      </View>
                      
                      <TouchableOpacity
                        style={styles.goalCardAddButton}
                        onPress={() => handleAddContribution(goal.id)}
                      >
                        <View style={[styles.goalCardAddIcon, { backgroundColor: categoryColor }]}>
                          <Text style={styles.goalCardAddIconText}>{icons.plus}</Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Floating Add Button */}
          <TouchableOpacity 
            style={styles.floatingAddButton}
            onPress={() => setShowAddModal(true)}
          >
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.floatingAddGradient}>
              <Text style={styles.floatingAddIcon}>{icons.plus}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {/* Add Goal Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Goal</Text>
            <Text style={styles.modalDescription}>Enter your savings goal details</Text>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Goal Name</Text>
              <TextInput
                style={styles.formInput}
                placeholder="e.g., Vacation Fund"
                placeholderTextColor={colors.textTertiary}
                value={goalName}
                onChangeText={setGoalName}
              />
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Target Amount</Text>
              <TextInput
                style={styles.formInput}
                placeholder="e.g., 5000"
                placeholderTextColor={colors.textTertiary}
                keyboardType="numeric"
                value={targetAmount}
                onChangeText={setTargetAmount}
              />
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Category</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScrollModal}>
                {categories.filter(c => c !== 'all').map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryPillModal,
                      modalCategory === category && styles.categoryPillModalActive
                    ]}
                    onPress={() => setModalCategory(category)}
                  >
                    <Text style={[
                      styles.categoryPillTextModal,
                      modalCategory === category && styles.categoryPillTextModalActive
                    ]}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
            
            <TouchableOpacity
              style={styles.modalButton}
              onPress={handleCreateGoal}
            >
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.modalButtonGradient}>
                <Text style={styles.modalButtonText}>Create Goal</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.modalCancelButton}
              onPress={handleCloseModal}
            >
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
  headerSection: {
    backgroundColor: colors.card,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusXL,
    borderBottomRightRadius: dimensions.borderRadiusXL,
    marginBottom: spacing.lg,
  },
  headerContent: {
    marginBottom: spacing.lg,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  searchSection: {
    marginBottom: spacing.md,
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.md,
    ...layout.shadowLight,
  },
  searchInputIcon: {
    fontSize: 18,
    marginRight: spacing.md,
    color: colors.textTertiary,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textPrimary,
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
  goalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  goalGridCard: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    marginBottom: spacing.md,
    overflow: 'hidden',
    ...layout.shadow,
  },
  goalCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  goalCardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalCardIconText: {
    fontSize: 20,
  },
  goalCardProgress: {
    alignItems: 'flex-end',
  },
  goalCardProgressPercent: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
  },
  goalCardBody: {
    padding: spacing.md,
    paddingTop: 0,
  },
  goalCardName: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  goalCardAmount: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  goalCardProgressBar: {
    height: 4,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 2,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  goalCardProgressFill: {
    height: '100%',
    borderRadius: 2,
  },
  goalCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalCardBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
    backgroundColor: colors.border,
  },
  goalCardBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  goalCardAddButton: {
    width: 32,
    height: 32,
  },
  goalCardAddIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalCardAddIconText: {
    fontSize: 16,
    color: colors.textOnPrimary,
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
    fontSize: 28,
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
    overflow: 'hidden',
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
  categoryScrollModal: {
    marginBottom: 0,
    maxHeight: 50,
  },
  categoryPillModal: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
    backgroundColor: colors.backgroundSecondary,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryPillModalActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryPillTextModal: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryPillTextModalActive: {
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

export default GoalsScreen;
