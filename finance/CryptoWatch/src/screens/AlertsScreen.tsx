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

const AlertsScreen = ({ navigation }: any) => {
  const { priceAlerts, cryptocurrencies, addAlert, removeAlert } = useCryptoStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    cryptoId: '',
    targetPrice: '',
    condition: 'above' as 'above' | 'below',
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

  const openAddModal = () => {
    setFormData({ cryptoId: '', targetPrice: '', condition: 'above' });
    setModalVisible(true);
  };

  const handleAddAlert = () => {
    if (!formData.cryptoId || !formData.targetPrice) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const crypto = cryptocurrencies.find(c => c.id === formData.cryptoId);
    if (!crypto) {
      Alert.alert('Error', 'Please select a valid cryptocurrency');
      return;
    }

    addAlert({
      cryptoId: formData.cryptoId,
      symbol: crypto.symbol,
      name: crypto.name,
      targetPrice: parseFloat(formData.targetPrice),
      currentPrice: crypto.currentPrice,
      condition: formData.condition,
      isActive: true,
      icon: crypto.icon,
    });

    setModalVisible(false);
    Alert.alert('Success', 'Alert created successfully!');
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Alert',
      'Are you sure you want to delete this alert?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => removeAlert(id),
        },
      ]
    );
  };

  const toggleAlert = (id: string, currentStatus: boolean) => {
    // This would update the alert status in the store
    Alert.alert('Toggle Alert', `Alert ${currentStatus ? 'disabled' : 'enabled'}`);
  };

  const activeAlerts = priceAlerts.filter(alert => alert.isActive);
  const triggeredAlerts = priceAlerts.filter(alert => alert.triggeredAt);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerTitle}>Price Alerts</Text>
            <Text style={styles.headerSubtitle}>Never miss a price movement</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Summary Cards */}
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.alerts}</Text>
              <Text style={styles.summaryValue}>{activeAlerts.length}</Text>
              <Text style={styles.summaryLabel}>Active</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.check}</Text>
              <Text style={styles.summaryValue}>{triggeredAlerts.length}</Text>
              <Text style={styles.summaryLabel}>Triggered</Text>
            </View>
          </View>

          {/* Add Alert Button */}
          <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
            <Text style={styles.addIcon}>{icons.add}</Text>
            <Text style={styles.addText}>Create New Alert</Text>
          </TouchableOpacity>

          {/* Active Alerts */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Alerts</Text>
            {activeAlerts.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.alerts}</Text>
                <Text style={styles.emptyText}>No active alerts</Text>
                <Text style={styles.emptySubtext}>Create your first price alert</Text>
              </View>
            ) : (
              activeAlerts.map((alert) => (
                <TouchableOpacity
                  key={alert.id}
                  style={styles.alertItem}
                  onLongPress={() => handleDelete(alert.id)}
                >
                  <View style={[styles.alertIcon, { backgroundColor: colors.cryptoGold + '20' }]}>
                    <Text style={styles.alertIconText}>{alert.icon}</Text>
                  </View>
                  <View style={styles.alertInfo}>
                    <Text style={styles.alertName}>{alert.name}</Text>
                    <Text style={[
                      styles.alertCondition,
                      alert.condition === 'above' ? styles.aboveCondition : styles.belowCondition
                    ]}>
                      {alert.condition === 'above' ? '⬆️ Above' : '⬇️ Below'} {formatCurrency(alert.targetPrice)}
                    </Text>
                    <Text style={styles.alertCurrent}>Current: {formatCurrency(alert.currentPrice)}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.toggleButton}
                    onPress={() => toggleAlert(alert.id, alert.isActive)}
                  >
                    <Text style={styles.toggleIcon}>{alert.isActive ? '🔔' : '🔕'}</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              ))
            )}
          </View>

          {/* Triggered Alerts */}
          {triggeredAlerts.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Triggered Alerts</Text>
              {triggeredAlerts.map((alert) => (
                <TouchableOpacity key={alert.id} style={[styles.alertItem, styles.triggeredItem]}>
                  <View style={[styles.alertIcon, { backgroundColor: colors.success + '20' }]}>
                    <Text style={styles.alertIconText}>{icons.check}</Text>
                  </View>
                  <View style={styles.alertInfo}>
                    <Text style={styles.alertName}>{alert.name}</Text>
                    <Text style={styles.alertCondition}>
                      Target: {formatCurrency(alert.targetPrice)} reached!
                    </Text>
                    <Text style={styles.alertTriggeredAt}>
                      Triggered: {new Date(alert.triggeredAt || '').toLocaleDateString()}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => handleDelete(alert.id)}>
                    <Text style={styles.deleteIcon}>{icons.delete}</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </Animated.View>
      </ScrollView>

      {/* Add Alert Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create Price Alert</Text>
            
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
              <Text style={styles.formLabel}>Target Price (USD)</Text>
              <TextInput
                style={styles.formInput}
                value={formData.targetPrice}
                onChangeText={(text) => setFormData({ ...formData, targetPrice: text })}
                placeholder="0.00"
                keyboardType="numeric"
                placeholderTextColor={colors.textSecondary}
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Condition</Text>
              <View style={styles.conditionOptions}>
                <TouchableOpacity
                  style={[
                    styles.conditionOption,
                    formData.condition === 'above' && styles.conditionOptionActive
                  ]}
                  onPress={() => setFormData({ ...formData, condition: 'above' })}
                >
                  <Text style={[
                    styles.conditionOptionText,
                    formData.condition === 'above' && styles.conditionOptionTextActive
                  ]}>Above</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.conditionOption,
                    formData.condition === 'below' && styles.conditionOptionActive
                  ]}
                  onPress={() => setFormData({ ...formData, condition: 'below' })}
                >
                  <Text style={[
                    styles.conditionOptionText,
                    formData.condition === 'below' && styles.conditionOptionTextActive
                  ]}>Below</Text>
                </TouchableOpacity>
              </View>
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
                onPress={handleAddAlert}
              >
                <Text style={styles.confirmButtonText}>Create</Text>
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
  summaryRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    marginHorizontal: spacing.xs,
    ...layout.shadowLight,
  },
  summaryIcon: {
    fontSize: 32,
    marginBottom: spacing.xs,
  },
  summaryValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  summaryLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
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
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadowLight,
  },
  triggeredItem: {
    opacity: 0.7,
  },
  alertIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  alertIconText: {
    fontSize: 20,
  },
  alertInfo: {
    flex: 1,
  },
  alertName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  alertCondition: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  aboveCondition: {
    color: colors.cryptoGreen,
  },
  belowCondition: {
    color: colors.cryptoRed,
  },
  alertCurrent: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  alertTriggeredAt: {
    fontSize: fontSize.xs,
    color: colors.success,
  },
  toggleButton: {
    padding: spacing.sm,
  },
  toggleIcon: {
    fontSize: 20,
  },
  deleteIcon: {
    fontSize: 20,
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
  conditionOptions: {
    flexDirection: 'row',
  },
  conditionOption: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    backgroundColor: colors.background,
    marginHorizontal: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  conditionOptionActive: {
    backgroundColor: colors.primary,
  },
  conditionOptionText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  conditionOptionTextActive: {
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

export default AlertsScreen;
