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
import useBillGuardStore, { Subscription } from '../store/billGuardStore';

const SubscriptionsScreen = ({ navigation }: any) => {
  const { subscriptions, toggleSubscription, deleteSubscription, addSubscription } = useBillGuardStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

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

  const categories = ['all', 'streaming', 'music', 'entertainment', 'productivity', 'cloud', 'other'];

  const filteredSubscriptions = subscriptions.filter((sub) => {
    const matchesSearch = sub.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || sub.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const handleToggle = (id: string) => {
    toggleSubscription(id);
  };

  const handleDelete = (id: string) => {
    deleteSubscription(id);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'streaming': return colors.knowledge;
      case 'music': return colors.wisdom;
      case 'entertainment': return colors.accent;
      case 'productivity': return colors.learning;
      case 'cloud': return colors.secondary;
      default: return colors.primary;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient 
          colors={[colors.primary, colors.accent, colors.primaryDark]} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
            <View style={styles.headerTop}>
              <Text style={styles.greeting}>Your Subscriptions</Text>
              <Text style={styles.name}>Manage & Track</Text>
            </View>
            <Text style={styles.subtitle}>{subscriptions.length} subscriptions total</Text>
          </Animated.View>
          
          {/* Floating Stats */}
          <Animated.View style={[styles.headerStats, { opacity: fadeAnim }]}>
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.subscriptions}</Text>
              </View>
              <Text style={styles.headerStatValue}>{subscriptions.filter((s) => s.isActive).length}</Text>
              <Text style={styles.headerStatLabel}>Active</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.card}</Text>
              </View>
              <Text style={styles.headerStatValue}>{subscriptions.filter((s) => !s.isActive).length}</Text>
              <Text style={styles.headerStatLabel}>Inactive</Text>
            </View>
            <View style={styles.headerDivider} />
            <View style={styles.headerStat}>
              <View style={styles.statIconWrapper}>
                <Text style={styles.statIcon}>{icons.fire}</Text>
              </View>
              <Text style={styles.headerStatValue}>{subscriptions.filter((s) => s.isActive && s.usage === 'high').length}</Text>
              <Text style={styles.headerStatLabel}>High Usage</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Text style={styles.searchIcon}>{icons.search}</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search subscriptions..."
                placeholderTextColor={colors.textTertiary}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          {/* Category Filter */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  selectedCategory === category && styles.categoryChipActive,
                  selectedCategory === category && { backgroundColor: getCategoryColor(category) }
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive
                ]}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Subscriptions List */}
          <View style={styles.subscriptionsSection}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Text style={styles.sectionTitle}>{filteredSubscriptions.length} {selectedCategory === 'all' ? 'Subscriptions' : selectedCategory}</Text>
                <Text style={styles.sectionSubtitle}>Filtered list</Text>
              </View>
            </View>
            {filteredSubscriptions.map((sub, index) => (
              <View 
                key={sub.id} 
                style={[styles.subscriptionCard, index === 0 && styles.subscriptionCardFirst]}
              >
                <View style={styles.subscriptionHeader}>
                  <View style={[styles.subscriptionIcon, { backgroundColor: getCategoryColor(sub.category) + '20' }]}>
                    <Text style={styles.subscriptionIconText}>{sub.icon}</Text>
                  </View>
                  <View style={styles.subscriptionToggle}>
                    <TouchableOpacity
                      style={[styles.toggleButton, sub.isActive ? styles.toggleActive : styles.toggleInactive]}
                      onPress={() => handleToggle(sub.id)}
                    >
                      <View style={[styles.toggleDot, sub.isActive && styles.toggleDotActive]} />
                    </TouchableOpacity>
                  </View>
                </View>
                <Text style={styles.subscriptionName}>{sub.name}</Text>
                <View style={styles.subscriptionMeta}>
                  <View style={styles.subscriptionMetaItem}>
                    <Text style={styles.subscriptionMetaIcon}>{icons.card}</Text>
                    <Text style={styles.subscriptionMetaText}>{formatCurrency(sub.price)}/{sub.billingCycle}</Text>
                  </View>
                  <View style={styles.subscriptionMetaItem}>
                    <Text style={styles.subscriptionMetaIcon}>{icons.calendar}</Text>
                    <Text style={styles.subscriptionMetaText}>{new Date(sub.nextBillingDate).toLocaleDateString()}</Text>
                  </View>
                </View>
                <View style={styles.subscriptionFooter}>
                  <View style={[styles.usageBadge, { 
                    backgroundColor: sub.usage === 'high' ? colors.success + '20' : 
                                  sub.usage === 'medium' ? colors.warning + '20' : colors.danger + '20'
                  }]}>
                    <Text style={[styles.usageText, { 
                      color: sub.usage === 'high' ? colors.success : 
                            sub.usage === 'medium' ? colors.warning : colors.danger
                    }]}>{sub.usage} usage</Text>
                  </View>
                  {!sub.isActive && (
                    <View style={styles.inactiveBadge}>
                      <Text style={styles.inactiveText}>Inactive</Text>
                    </View>
                  )}
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(sub.id)}
                >
                  <Text style={styles.deleteButtonText}>{icons.delete} Remove</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Add Subscription Button */}
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setShowAddModal(true)}
          >
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.addButtonGradient}>
              <Text style={styles.addButtonText}>{icons.plus} Add Subscription</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {/* Add Subscription Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Subscription</Text>
            <Text style={styles.modalDescription}>Enter subscription details</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setShowAddModal(false)}
            >
              <Text style={styles.modalButtonText}>Close</Text>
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
  header: {
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  headerTop: {
    marginBottom: spacing.sm,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  headerStat: {
    alignItems: 'center',
  },
  statIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  statIcon: {
    fontSize: 18,
  },
  headerStatValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  headerStatLabel: {
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.7)',
  },
  headerDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  greeting: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.xs,
  },
  name: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.7)',
  },
  content: {
    padding: spacing.lg,
  },
  searchContainer: {
    marginBottom: spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.md,
    ...layout.shadowLight,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  categoryScroll: {
    marginBottom: spacing.lg,
  },
  categoryChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
    backgroundColor: colors.card,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    borderColor: 'transparent',
  },
  categoryText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: colors.textPrimary,
  },
  subscriptionsSection: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitleRow: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  subscriptionCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  subscriptionCardFirst: {
    marginTop: 0,
  },
  subscriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  subscriptionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subscriptionIconText: {
    fontSize: 28,
  },
  subscriptionToggle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleButton: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.border,
    padding: 2,
  },
  toggleActive: {
    backgroundColor: colors.secondary,
  },
  toggleInactive: {
    backgroundColor: colors.border,
  },
  toggleDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.card,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleDotActive: {
    transform: [{ translateX: 20 }],
  },
  subscriptionName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subscriptionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  subscriptionMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  subscriptionMetaIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  subscriptionMetaText: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  subscriptionFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  usageBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  usageText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  inactiveBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
    backgroundColor: colors.border,
  },
  inactiveText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    backgroundColor: colors.danger + '10',
  },
  deleteButtonText: {
    fontSize: fontSize.sm,
    color: colors.danger,
    fontWeight: '500',
  },
  addButton: {
    marginBottom: spacing.xl,
  },
  addButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: fontSize.base,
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
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  modalButton: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default SubscriptionsScreen;
