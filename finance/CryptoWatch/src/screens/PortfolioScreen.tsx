import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useCryptoStore from '../store/cryptoStore';

const PortfolioScreen = ({ navigation }: any) => {
  const {
    portfolioHoldings,
    getTotalPortfolioValue,
    getTotalProfitLoss,
    getTotalProfitLossPercentage,
    addHolding,
    removeHolding,
    cryptocurrencies,
  } = useCryptoStore();

  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    cryptoId: '',
    amount: '',
    averageBuyPrice: '',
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

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
  };

  const openAddModal = () => {
    setFormData({ cryptoId: '', amount: '', averageBuyPrice: '' });
    setModalVisible(true);
  };

  const handleAddHolding = () => {
    if (!formData.cryptoId || !formData.amount || !formData.averageBuyPrice) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const crypto = cryptocurrencies.find(c => c.id === formData.cryptoId);
    if (!crypto) {
      Alert.alert('Error', 'Please select a valid cryptocurrency');
      return;
    }

    addHolding({
      cryptoId: formData.cryptoId,
      symbol: crypto.symbol,
      name: crypto.name,
      amount: parseFloat(formData.amount),
      averageBuyPrice: parseFloat(formData.averageBuyPrice),
      currentPrice: crypto.currentPrice,
      icon: crypto.icon,
      color: crypto.color,
    });

    setModalVisible(false);
    Alert.alert('Success', 'Holding added successfully!');
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Holding',
      'Are you sure you want to delete this holding?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => removeHolding(id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerTitle}>Portfolio</Text>
            <Text style={styles.headerSubtitle}>Manage your crypto holdings</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Portfolio Summary */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Value</Text>
            <Text style={styles.summaryValue}>{formatCurrency(getTotalPortfolioValue())}</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryStat}>P/L: {formatCurrency(getTotalProfitLoss())}</Text>
              <Text style={[
                styles.summaryStat,
                getTotalProfitLossPercentage() >= 0 ? styles.profitValue : styles.lossValue
              ]}>
                ({formatPercentage(getTotalProfitLossPercentage())})
              </Text>
            </View>
          </View>

          {/* Add Holding Button */}
          <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
            <Text style={styles.addIcon}>{icons.add}</Text>
            <Text style={styles.addText}>Add Holding</Text>
          </TouchableOpacity>

          {/* Holdings List */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Holdings</Text>
            {portfolioHoldings.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.portfolio}</Text>
                <Text style={styles.emptyText}>No holdings yet</Text>
                <Text style={styles.emptySubtext}>Add your first crypto holding</Text>
              </View>
            ) : (
              portfolioHoldings.map((holding) => (
                <TouchableOpacity
                  key={holding.id}
                  style={styles.holdingItem}
                  onLongPress={() => handleDelete(holding.id)}
                >
                  <View style={[styles.holdingIcon, { backgroundColor: holding.color + '20' }]}>
                    <Text style={styles.holdingIconText}>{holding.icon}</Text>
                  </View>
                  <View style={styles.holdingInfo}>
                    <Text style={styles.holdingName}>{holding.name}</Text>
                    <Text style={styles.holdingSymbol}>{holding.amount} {holding.symbol}</Text>
                    <Text style={styles.holdingPrice}>
                      Avg: {formatCurrency(holding.averageBuyPrice)}
                    </Text>
                  </View>
                  <View style={styles.holdingValues}>
                    <Text style={styles.holdingValue}>{formatCurrency(holding.totalValue)}</Text>
                    <Text style={[
                      styles.holdingChange,
                      holding.profitLossPercentage >= 0 ? styles.profitValue : styles.lossValue
                    ]}>
                      {formatPercentage(holding.profitLossPercentage)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        </Animated.View>
      </ScrollView>

      {/* Add Holding Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Holding</Text>
            
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Cryptocurrency</Text>
              <ScrollView style={styles.cryptoScroll} horizontal showsHorizontalScrollIndicator={false}>
                {cryptocurrencies.map((crypto) => (
                  <TouchableOpacity
                    key={crypto.id}
                    style={[
                      styles.cryptoChip,
                      formData.cryptoId === crypto.id && styles.cryptoChipActive
                    ]}
                    onPress={() => setFormData({ ...formData, cryptoId: crypto.id })}
                  >
                    <Text style={styles.cryptoChipIcon}>{crypto.icon}</Text>
                    <Text style={[
                      styles.cryptoChipText,
                      formData.cryptoId === crypto.id && styles.cryptoChipTextActive
                    ]}>{crypto.symbol}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Amount</Text>
              <TextInput
                style={styles.formInput}
                value={formData.amount}
                onChangeText={(text) => setFormData({ ...formData, amount: text })}
                placeholder="0.00"
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Average Buy Price (USD)</Text>
              <TextInput
                style={styles.formInput}
                value={formData.averageBuyPrice}
                onChangeText={(text) => setFormData({ ...formData, averageBuyPrice: text })}
                placeholder="0.00"
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleAddHolding}
              >
                <Text style={styles.confirmButtonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
  },
  summaryCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  summaryLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  summaryValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryStat: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  profitValue: {
    color: colors.cryptoGreen,
  },
  lossValue: {
    color: colors.cryptoRed,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  addIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
    color: colors.textPrimary,
  },
  addText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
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
  emptyState: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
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
  holdingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadowLight,
  },
  holdingIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  holdingIconText: {
    fontSize: 24,
  },
  holdingInfo: {
    flex: 1,
  },
  holdingName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  holdingSymbol: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  holdingPrice: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  holdingValues: {
    alignItems: 'flex-end',
  },
  holdingValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  holdingChange: {
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: colors.card,
    borderTopLeftRadius: dimensions.borderRadiusLarge,
    borderTopRightRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
  },
  modalTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  formSection: {
    marginBottom: spacing.md,
  },
  formLabel: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  formInput: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  cryptoScroll: {
    marginBottom: spacing.sm,
  },
  cryptoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.sm,
    marginRight: spacing.sm,
  },
  cryptoChipActive: {
    backgroundColor: colors.primary,
  },
  cryptoChipIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  cryptoChipText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  cryptoChipTextActive: {
    color: colors.textPrimary,
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: spacing.lg,
  },
  modalButton: {
    flex: 1,
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: colors.background,
    marginRight: spacing.sm,
  },
  cancelButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  confirmButton: {
    backgroundColor: colors.primary,
    marginLeft: spacing.sm,
  },
  confirmButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default PortfolioScreen;
