import React from 'react';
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
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useCreditClimbStore, CreditTip } from '../store/creditClimbStore';

const TipsScreen = () => {
  const { tips, completeTip, addTip } = useCreditClimbStore();
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [category, setCategory] = React.useState<'payment' | 'utilization' | 'history' | 'inquiries' | 'diversity'>('payment');
  const [priority, setPriority] = React.useState<'high' | 'medium' | 'low'>('high');

  const categories = [
    { id: 'payment', label: 'Payment', icon: icons.payment },
    { id: 'utilization', label: 'Utilization', icon: icons.utilization },
    { id: 'history', label: 'History', icon: icons.history },
    { id: 'inquiries', label: 'Inquiries', icon: icons.inquiries },
    { id: 'diversity', label: 'Diversity', icon: icons.diversity },
  ];

  const handleAddTip = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in title and description');
      return;
    }

    addTip({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      completed: false,
    });

    setTitle('');
    setDescription('');
    setCategory('payment');
    setPriority('high');
    setShowAddModal(false);
  };

  const handleCompleteTip = (id: string) => {
    completeTip(id);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return colors.danger;
      case 'medium':
        return colors.warning;
      case 'low':
        return colors.info;
      default:
        return colors.textSecondary;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'payment':
        return colors.success;
      case 'utilization':
        return colors.primary;
      case 'history':
        return colors.secondary;
      case 'inquiries':
        return colors.warning;
      case 'diversity':
        return colors.accent;
      default:
        return colors.textSecondary;
    }
  };

  const completedTips = tips.filter((t) => t.completed);
  const pendingTips = tips.filter((t) => !t.completed);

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
            <Text style={styles.headerTitle}>Credit Tips</Text>
            <Text style={styles.headerSubtitle}>Personalized improvement strategies</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: colors.card + '40' }]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>{icons.tips}</Text>
              </View>
              <Text style={styles.statValue}>{pendingTips.length}</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.card + '40' }]}>
              <View style={styles.statIconContainer}>
                <Text style={styles.statIcon}>{icons.success}</Text>
              </View>
              <Text style={styles.statValue}>{completedTips.length}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Pending Tips */}
          <Text style={styles.sectionTitle}>Pending Tips</Text>
          {pendingTips.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>{icons.tips}</Text>
              <Text style={styles.emptyTitle}>No pending tips</Text>
              <Text style={styles.emptySubtitle}>Add your first improvement tip</Text>
            </View>
          ) : (
            pendingTips.map((tip) => (
              <View key={tip.id} style={styles.tipCard}>
                <View style={styles.tipHeader}>
                  <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(tip.category) + '20' }]}>
                    <Text style={[styles.categoryBadgeText, { color: getCategoryColor(tip.category) }]}>
                      {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
                    </Text>
                  </View>
                  <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(tip.priority) + '20' }]}>
                    <Text style={[styles.priorityBadgeText, { color: getPriorityColor(tip.priority) }]}>
                      {tip.priority.charAt(0).toUpperCase() + tip.priority.slice(1)}
                    </Text>
                  </View>
                </View>
                <Text style={styles.tipTitle}>{tip.title}</Text>
                <Text style={styles.tipDescription}>{tip.description}</Text>
                <TouchableOpacity 
                  style={styles.completeButton}
                  onPress={() => handleCompleteTip(tip.id)}
                >
                  <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.completeButtonGradient}>
                    <Text style={styles.completeButtonText}>Mark Complete</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            ))
          )}

          {/* Completed Tips */}
          {completedTips.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Completed Tips</Text>
              {completedTips.map((tip) => (
                <View key={tip.id} style={[styles.tipCard, styles.tipCardCompleted]}>
                  <View style={styles.tipHeader}>
                    <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(tip.category) + '20' }]}>
                      <Text style={[styles.categoryBadgeText, { color: getCategoryColor(tip.category) }]}>
                        {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
                      </Text>
                    </View>
                    <View style={styles.completedBadge}>
                      <Text style={styles.completedBadgeText}>{icons.success} Done</Text>
                    </View>
                  </View>
                  <Text style={[styles.tipTitle, styles.tipTitleCompleted]}>{tip.title}</Text>
                  <Text style={styles.tipDescription}>{tip.description}</Text>
                </View>
              ))}
            </>
          )}
        </View>
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity 
        style={styles.floatingAddButton}
        onPress={() => setShowAddModal(true)}
      >
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.floatingAddGradient}>
          <Text style={styles.floatingAddIcon}>{icons.add}</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Add Tip Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Credit Tip</Text>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Title</Text>
              <TextInput
                style={styles.formInput}
                placeholder="e.g., Pay bills on time"
                placeholderTextColor={colors.textTertiary}
                value={title}
                onChangeText={setTitle}
              />
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Description</Text>
              <TextInput
                style={[styles.formInput, styles.textArea]}
                placeholder="Add details about this tip..."
                placeholderTextColor={colors.textTertiary}
                multiline
                numberOfLines={3}
                value={description}
                onChangeText={setDescription}
              />
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Category</Text>
              <View style={styles.categoryGrid}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.categoryOption,
                      category === cat.id && styles.categoryOptionActive
                    ]}
                    onPress={() => setCategory(cat.id as any)}
                  >
                    <Text style={[
                      styles.categoryOptionText,
                      category === cat.id && styles.categoryOptionTextActive
                    ]}>
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Priority</Text>
              <View style={styles.priorityGrid}>
                {(['high', 'medium', 'low'] as const).map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[
                      styles.priorityOption,
                      priority === p && styles.priorityOptionActive
                    ]}
                    onPress={() => setPriority(p)}
                  >
                    <Text style={[
                      styles.priorityOptionText,
                      priority === p && styles.priorityOptionTextActive
                    ]}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <TouchableOpacity style={styles.modalButton} onPress={handleAddTip}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.modalButtonGradient}>
                <Text style={styles.modalButtonText}>Add Tip</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.modalCancelButton} onPress={() => setShowAddModal(false)}>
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
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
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
  },
  tipCard: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadiusXL,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tipCardCompleted: {
    opacity: 0.5,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  categoryBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  categoryBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  priorityBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  priorityBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  completedBadge: {
    backgroundColor: colors.success + '30',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  completedBadgeText: {
    fontSize: fontSize.xs,
    color: colors.success,
    fontWeight: '600',
  },
  tipTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  tipTitleCompleted: {
    textDecorationLine: 'line-through',
  },
  tipDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  completeButton: {
    alignSelf: 'flex-start',
  },
  completeButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  completeButtonText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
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
    minWidth: '30%',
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
  priorityGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  priorityOption: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  priorityOptionActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  priorityOptionText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  priorityOptionTextActive: {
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

export default TipsScreen;
