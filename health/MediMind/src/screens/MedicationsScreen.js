import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMedicationStore, MEDICATION_TYPES, FREQUENCY_OPTIONS, PRIORITY_LEVELS } from '../store/medicationStore';

const MedicationsScreen = ({ navigation }) => {
  const { 
    medications, 
    reminders,
    addMedication,
    updateMedication,
    deleteMedication,
    addReminder,
    deleteReminder 
  } = useMedicationStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMedication, setEditingMedication] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'pill',
    dosage: '',
    frequency: 'daily',
    timeOfDay: ['morning'],
    instructions: '',
    priority: 'medium',
    color: '#6366F1',
    doctor: '',
    pharmacy: '',
    reminderEnabled: true,
    reminderTime: '09:00',
  });
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleAddMedication = () => {
    if (!formData.name || !formData.dosage) {
      Alert.alert('Error', 'Please enter medication name and dosage');
      return;
    }
    
    if (editingMedication) {
      updateMedication(editingMedication.id, formData);
      Alert.alert('Success', 'Medication updated successfully!');
    } else {
      const newMedication = addMedication(formData);
      if (formData.reminderEnabled) {
        addReminder({
          medicationId: newMedication.id,
          time: formData.reminderTime,
          days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
          enabled: true,
        });
      }
      Alert.alert('Success', 'Medication added successfully!');
    }
    
    resetForm();
  };
  
  const handleEditMedication = (medication) => {
    setEditingMedication(medication);
    setFormData({
      name: medication.name,
      type: medication.type,
      dosage: medication.dosage,
      frequency: medication.frequency,
      timeOfDay: medication.timeOfDay || ['morning'],
      instructions: medication.instructions || '',
      priority: medication.priority,
      color: medication.color,
      doctor: medication.doctor || '',
      pharmacy: medication.pharmacy || '',
      reminderEnabled: medication.reminderEnabled,
      reminderTime: reminders.find(r => r.medicationId === medication.id)?.time || '09:00',
    });
    setShowAddModal(true);
  };
  
  const handleDeleteMedication = (medication) => {
    Alert.alert(
      'Delete Medication',
      `Are you sure you want to delete ${medication.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            deleteMedication(medication.id);
            Alert.alert('Success', 'Medication deleted successfully!');
          }
        },
      ]
    );
  };
  
  const resetForm = () => {
    setFormData({
      name: '',
      type: 'pill',
      dosage: '',
      frequency: 'daily',
      timeOfDay: ['morning'],
      instructions: '',
      priority: 'medium',
      color: '#6366F1',
      doctor: '',
      pharmacy: '',
      reminderEnabled: true,
      reminderTime: '09:00',
    });
    setEditingMedication(null);
    setShowAddModal(false);
  };
  
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low': return colors.success;
      case 'medium': return colors.warning;
      case 'high': return colors.error;
      case 'critical': return '#DC2626';
      default: return colors.textSecondary;
    }
  };
  
  const getMedicationIcon = (type) => {
    switch (type) {
      case 'pill': return icons.pill;
      case 'tablet': return icons.tablet;
      case 'capsule': return icons.capsule;
      case 'liquid': return icons.liquid;
      case 'injection': return icons.injection;
      case 'inhaler': return icons.inhaler;
      case 'drops': return icons.drops;
      case 'cream': return icons.cream;
      case 'patch': return icons.patch;
      default: return icons.pill;
    }
  };
  
  const getReminderTime = (medicationId) => {
    const reminder = reminders.find(r => r.medicationId === medicationId);
    return reminder ? reminder.time : 'No reminder';
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Medications</Text>
            <Text style={styles.subtitle}>Manage your medications</Text>
            <TouchableOpacity 
              style={styles.addBtn}
              onPress={() => setShowAddModal(true)}
            >
              <Text style={styles.addBtnText}>+ Add Medication</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Medication List */}
          <View style={styles.medicationsSection}>
            <Text style={styles.sectionTitle}>
              Your Medications ({medications.length})
            </Text>
            
            {medications.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.medications}</Text>
                <Text style={styles.emptyText}>No medications added</Text>
                <Text style={styles.emptySubtext}>Add your first medication to get started</Text>
              </View>
            ) : (
              medications.map((medication) => (
                <View key={medication.id} style={styles.medicationCard}>
                  <View style={styles.medicationHeader}>
                    <View style={styles.medicationInfo}>
                      <View style={[styles.colorDot, { backgroundColor: medication.color }]} />
                      <Text style={styles.medicationIcon}>{getMedicationIcon(medication.type)}</Text>
                      <View style={styles.medicationDetails}>
                        <Text style={styles.medicationName}>{medication.name}</Text>
                        <Text style={styles.medicationDosage}>{medication.dosage} • {medication.frequency}</Text>
                      </View>
                    </View>
                    <View style={styles.priorityBadge}>
                      <Text style={[styles.priorityText, { color: getPriorityColor(medication.priority) }]}>
                        {medication.priority.toUpperCase()}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.medicationDetails}>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Type:</Text>
                      <Text style={styles.detailValue}>{MEDICATION_TYPES[medication.type]}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Reminder:</Text>
                      <Text style={styles.detailValue}>{getReminderTime(medication.id)}</Text>
                    </View>
                    {medication.doctor && (
                      <View style={styles.detailRow}>
                        <Text style={styles.detailLabel}>Doctor:</Text>
                        <Text style={styles.detailValue}>{medication.doctor}</Text>
                      </View>
                    )}
                    {medication.instructions && (
                      <View style={styles.instructionsRow}>
                        <Text style={styles.detailLabel}>Instructions:</Text>
                        <Text style={styles.instructionsText}>{medication.instructions}</Text>
                      </View>
                    )}
                  </View>
                  
                  <View style={styles.medicationActions}>
                    <TouchableOpacity 
                      style={styles.editBtn}
                      onPress={() => handleEditMedication(medication)}
                    >
                      <Text style={styles.editBtnText}>✏️ Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.deleteBtn}
                      onPress={() => handleDeleteMedication(medication)}
                    >
                      <Text style={styles.deleteBtnText}>🗑️ Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </View>
          
          {/* Quick Stats */}
          {medications.length > 0 && (
            <View style={styles.statsSection}>
              <Text style={styles.sectionTitle}>Quick Stats</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <Text style={styles.statIcon}>{icons.pill}</Text>
                  <Text style={styles.statValue}>{medications.length}</Text>
                  <Text style={styles.statLabel}>Total</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statIcon}>{icons.reminders}</Text>
                  <Text style={styles.statValue}>{reminders.filter(r => r.enabled).length}</Text>
                  <Text style={styles.statLabel}>Reminders</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statIcon}>{icons.critical}</Text>
                  <Text style={styles.statValue}>{medications.filter(m => m.priority === 'high' || m.priority === 'critical').length}</Text>
                  <Text style={styles.statLabel}>High Priority</Text>
                </View>
                <View style={styles.statCard}>
                  <Text style={styles.statIcon}>{icons.pharmacy}</Text>
                  <Text style={styles.statValue}>{medications.filter(m => m.refills <= 1).length}</Text>
                  <Text style={styles.statLabel}>Need Refill</Text>
                </View>
              </View>
            </View>
          )}
        </Animated.View>
      </ScrollView>
      
      {/* Add/Edit Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={resetForm}
      >
        <SafeAreaView style={styles.modalContainer}>
          <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.modalHeader}>
            <View style={styles.modalHeaderContent}>
              <Text style={styles.modalTitle}>
                {editingMedication ? 'Edit Medication' : 'Add New Medication'}
              </Text>
              <TouchableOpacity onPress={resetForm}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
          
          <ScrollView style={styles.modalContent}>
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Medication Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(value) => setFormData(prev => ({ ...prev, name: value }))}
                placeholder="Enter medication name"
              />
            </View>
            
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Dosage *</Text>
              <TextInput
                style={styles.input}
                value={formData.dosage}
                onChangeText={(value) => setFormData(prev => ({ ...prev, dosage: value }))}
                placeholder="e.g., 10mg, 1 tablet, 5ml"
              />
            </View>
            
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Type</Text>
              <View style={styles.typeSelector}>
                {Object.entries(MEDICATION_TYPES).map(([key, value]) => (
                  <TouchableOpacity
                    key={key}
                    style={[
                      styles.typeBtn,
                      formData.type === key && styles.typeBtnActive,
                    ]}
                    onPress={() => setFormData(prev => ({ ...prev, type: key }))}
                  >
                    <Text style={styles.typeIcon}>{getMedicationIcon(key)}</Text>
                    <Text style={[
                      styles.typeText,
                      formData.type === key && styles.typeTextActive,
                    ]}>
                      {value}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Frequency</Text>
              <View style={styles.frequencySelector}>
                {Object.entries(FREQUENCY_OPTIONS).map(([key, value]) => (
                  <TouchableOpacity
                    key={key}
                    style={[
                      styles.frequencyBtn,
                      formData.frequency === key && styles.frequencyBtnActive,
                    ]}
                    onPress={() => setFormData(prev => ({ ...prev, frequency: key }))}
                  >
                    <Text style={[
                      styles.frequencyText,
                      formData.frequency === key && styles.frequencyTextActive,
                    ]}>
                      {value}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Priority</Text>
              <View style={styles.prioritySelector}>
                {Object.entries(PRIORITY_LEVELS).map(([key, value]) => (
                  <TouchableOpacity
                    key={key}
                    style={[
                      styles.priorityBtn,
                      formData.priority === key && styles.priorityBtnActive,
                      { borderColor: getPriorityColor(key) }
                    ]}
                    onPress={() => setFormData(prev => ({ ...prev, priority: key }))}
                  >
                    <Text style={[
                      styles.priorityText,
                      formData.priority === key && styles.priorityTextActive,
                      { color: formData.priority === key ? getPriorityColor(key) : colors.textSecondary }
                    ]}>
                      {value}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Instructions</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.instructions}
                onChangeText={(value) => setFormData(prev => ({ ...prev, instructions: value }))}
                placeholder="Special instructions (optional)"
                multiline
              />
            </View>
            
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Doctor</Text>
              <TextInput
                style={styles.input}
                value={formData.doctor}
                onChangeText={(value) => setFormData(prev => ({ ...prev, doctor: value }))}
                placeholder="Doctor's name (optional)"
              />
            </View>
            
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Pharmacy</Text>
              <TextInput
                style={styles.input}
                value={formData.pharmacy}
                onChangeText={(value) => setFormData(prev => ({ ...prev, pharmacy: value }))}
                placeholder="Pharmacy name (optional)"
              />
            </View>
            
            <View style={styles.formActions}>
              <TouchableOpacity 
                style={[styles.formBtn, styles.cancelBtn]}
                onPress={resetForm}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.formBtn, styles.saveBtn]}
                onPress={handleAddMedication}
              >
                <Text style={styles.saveBtnText}>
                  {editingMedication ? 'Update' : 'Add'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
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
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContent: {
    padding: spacing.lg,
  },
  title: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  addBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  addBtnText: {
    color: colors.textLight,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  medicationsSection: {
    marginBottom: spacing.xl,
  },
  emptyState: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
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
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  medicationCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  medicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  medicationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  medicationIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  medicationDetails: {
    flex: 1,
  },
  medicationName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  medicationDosage: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  priorityBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    backgroundColor: colors.borderLight,
  },
  priorityText: {
    fontSize: fontSize.xs,
    fontWeight: 'bold',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  instructionsRow: {
    paddingVertical: spacing.xs,
  },
  detailLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    width: 80,
  },
  detailValue: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    flex: 1,
  },
  instructionsText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontStyle: 'italic',
  },
  medicationActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  editBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  editBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  deleteBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    backgroundColor: colors.error,
    alignItems: 'center',
  },
  deleteBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  statsSection: {
    marginBottom: spacing.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    paddingTop: 20,
    paddingBottom: 30,
  },
  modalHeaderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  closeBtn: {
    fontSize: fontSize.xl,
    color: colors.textLight,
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
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    backgroundColor: colors.surface,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  typeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  typeBtn: {
    flex: 1,
    minWidth: '30%',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  typeBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  typeIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  typeText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  typeTextActive: {
    color: colors.textLight,
  },
  frequencySelector: {
    gap: spacing.sm,
  },
  frequencyBtn: {
    padding: spacing.md,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  frequencyBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  frequencyText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  frequencyTextActive: {
    color: colors.textLight,
  },
  prioritySelector: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  priorityBtn: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  priorityBtnActive: {
    backgroundColor: colors.borderLight,
  },
  priorityText: {
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  formActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xl,
  },
  formBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: colors.borderLight,
  },
  cancelBtnText: {
    color: colors.textSecondary,
    fontWeight: '600',
  },
  saveBtn: {
    backgroundColor: colors.primary,
  },
  saveBtnText: {
    color: colors.textLight,
    fontWeight: '600',
  },
});

export default MedicationsScreen;
