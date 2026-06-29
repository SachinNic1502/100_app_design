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
import { useAllergyStore } from '../store/allergyStore';

const AllergiesScreen = ({ navigation }) => {
  const { 
    allergies, 
    addAllergy, 
    updateAllergy, 
    removeAllergy,
    getSevereAllergies 
  } = useAllergyStore();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingAllergy, setEditingAllergy] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'food',
    severity: 'mild',
    symptoms: '',
    notes: '',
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
    setEditingAllergy(null);
    setFormData({
      name: '',
      type: 'food',
      severity: 'mild',
      symptoms: '',
      notes: '',
    });
    setModalVisible(true);
  };

  const openEditModal = (allergy) => {
    setEditingAllergy(allergy);
    setFormData({
      name: allergy.name,
      type: allergy.type,
      severity: allergy.severity,
      symptoms: allergy.symptoms.join(', '),
      notes: allergy.notes || '',
    });
    setModalVisible(true);
  };

  const saveAllergy = () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter an allergy name');
      return;
    }

    const allergyData = {
      ...formData,
      symptoms: formData.symptoms.split(',').map(s => s.trim()).filter(s => s),
    };

    if (editingAllergy) {
      updateAllergy(editingAllergy.id, allergyData);
    } else {
      addAllergy(allergyData);
    }

    setModalVisible(false);
  };

  const confirmDelete = (allergy) => {
    Alert.alert(
      'Delete Allergy',
      `Are you sure you want to delete "${allergy.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => removeAllergy(allergy.id),
        },
      ]
    );
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'mild': return colors.warning;
      case 'moderate': return colors.warning;
      case 'severe': return colors.error;
      case 'lifeThreatening': return colors.primary;
      default: return colors.textSecondary;
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'mild': return icons.mild;
      case 'moderate': return icons.moderate;
      case 'severe': return icons.severe;
      case 'lifeThreatening': return icons.lifeThreatening;
      default: return icons.unknown;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'food': return icons.food;
      case 'environmental': return icons.treeNut;
      case 'medication': return icons.medicine;
      case 'other': return icons.info;
      default: return icons.unknown;
    }
  };

  const severeAllergies = getSevereAllergies();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Allergies</Text>
        <TouchableOpacity style={styles.addButton} onPress={openAddModal}>
          <Text style={styles.addIcon}>{icons.add}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Animated.View style={[
          styles.content,
          { 
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}>
          {/* Summary Cards */}
          <View style={styles.summarySection}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.warning}</Text>
              <View style={styles.summaryInfo}>
                <Text style={styles.summaryValue}>{severeAllergies.length}</Text>
                <Text style={styles.summaryLabel}>Severe Allergies</Text>
              </View>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryIcon}>{icons.safe}</Text>
              <View style={styles.summaryInfo}>
                <Text style={styles.summaryValue}>{allergies.length}</Text>
                <Text style={styles.summaryLabel}>Total Allergies</Text>
              </View>
            </View>
          </View>

          {/* Severe Allergies Alert */}
          {severeAllergies.length > 0 && (
            <View style={styles.alertSection}>
              <Text style={styles.alertTitle}>⚠️ Severe Allergies Require Attention</Text>
              <Text style={styles.alertSubtitle}>
                These allergies may cause serious reactions. Always carry necessary medication.
              </Text>
            </View>
          )}

          {/* Allergies List */}
          <View style={styles.allergiesSection}>
            <Text style={styles.sectionTitle}>All Allergies</Text>
            {allergies.map((allergy) => (
              <View key={allergy.id} style={styles.allergyCard}>
                <View style={styles.allergyHeader}>
                  <View style={styles.allergyInfo}>
                    <Text style={styles.allergyIcon}>
                      {getTypeIcon(allergy.type)}
                    </Text>
                    <View style={styles.allergyDetails}>
                      <Text style={styles.allergyName}>{allergy.name}</Text>
                      <Text style={styles.allergyType}>{allergy.type}</Text>
                    </View>
                  </View>
                  <View style={styles.allergySeverity}>
                    <Text style={[styles.severityIcon, { color: getSeverityColor(allergy.severity) }]}>
                      {getSeverityIcon(allergy.severity)}
                    </Text>
                    <Text style={[styles.severityText, { color: getSeverityColor(allergy.severity) }]}>
                      {allergy.severity}
                    </Text>
                  </View>
                </View>

                {allergy.symptoms.length > 0 && (
                  <View style={styles.symptomsSection}>
                    <Text style={styles.symptomsTitle}>Symptoms:</Text>
                    <View style={styles.symptomsList}>
                      {allergy.symptoms.map((symptom, index) => (
                        <View key={index} style={styles.symptomTag}>
                          <Text style={styles.symptomText}>{symptom}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {allergy.notes && (
                  <View style={styles.notesSection}>
                    <Text style={styles.notesTitle}>Notes:</Text>
                    <Text style={styles.notesText}>{allergy.notes}</Text>
                  </View>
                )}

                <View style={styles.allergyActions}>
                  <TouchableOpacity 
                    style={styles.editButton}
                    onPress={() => openEditModal(allergy)}
                  >
                    <Text style={styles.editIcon}>{icons.edit}</Text>
                    <Text style={styles.editText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.deleteButton}
                    onPress={() => confirmDelete(allergy)}
                  >
                    <Text style={styles.deleteIcon}>{icons.delete}</Text>
                    <Text style={styles.deleteText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {allergies.length === 0 && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.food}</Text>
                <Text style={styles.emptyTitle}>No Allergies Added</Text>
                <Text style={styles.emptySubtitle}>
                  Add your allergies to get personalized safety alerts
                </Text>
                <TouchableOpacity style={styles.emptyButton} onPress={openAddModal}>
                  <Text style={styles.emptyButtonText}>Add Your First Allergy</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Animated.View>
      </ScrollView>

      {/* Add/Edit Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              {editingAllergy ? 'Edit Allergy' : 'Add Allergy'}
            </Text>
            <TouchableOpacity onPress={saveAllergy}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Allergy Name *</Text>
              <TextInput
                style={styles.formInput}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholder="e.g., Peanuts, Latex, Penicillin"
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Type</Text>
              <View style={styles.typeOptions}>
                {['food', 'environmental', 'medication', 'other'].map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.typeOption,
                      formData.type === type && styles.typeOptionSelected,
                    ]}
                    onPress={() => setFormData({ ...formData, type })}
                  >
                    <Text style={styles.typeIcon}>{getTypeIcon(type)}</Text>
                    <Text style={[
                      styles.typeText,
                      formData.type === type && styles.typeTextSelected,
                    ]}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Severity</Text>
              <View style={styles.severityOptions}>
                {['mild', 'moderate', 'severe', 'lifeThreatening'].map((severity) => (
                  <TouchableOpacity
                    key={severity}
                    style={[
                      styles.severityOption,
                      formData.severity === severity && styles.severityOptionSelected,
                      { borderColor: getSeverityColor(severity) },
                    ]}
                    onPress={() => setFormData({ ...formData, severity })}
                  >
                    <Text style={[
                      styles.severityOptionIcon,
                      { color: getSeverityColor(severity) }
                    ]}>
                      {getSeverityIcon(severity)}
                    </Text>
                    <Text style={[
                      styles.severityOptionText,
                      formData.severity === severity && styles.severityOptionTextSelected,
                    ]}>
                      {severity.charAt(0).toUpperCase() + severity.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Symptoms (comma separated)</Text>
              <TextInput
                style={[styles.formInput, styles.formInputMultiline]}
                value={formData.symptoms}
                onChangeText={(text) => setFormData({ ...formData, symptoms: text })}
                placeholder="e.g., Hives, Swelling, Difficulty breathing"
                multiline
              />
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>Notes</Text>
              <TextInput
                style={[styles.formInput, styles.formInputMultiline]}
                value={formData.notes}
                onChangeText={(text) => setFormData({ ...formData, notes: text })}
                placeholder="Any additional notes or instructions"
                multiline
              />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIcon: {
    fontSize: 20,
    color: colors.surface,
  },
  content: {
    padding: spacing.lg,
  },
  summarySection: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  summaryCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  summaryIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  summaryInfo: {
    flex: 1,
  },
  summaryValue: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  summaryLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  alertSection: {
    backgroundColor: colors.error + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.error + '30',
  },
  alertTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.error,
    marginBottom: spacing.sm,
  },
  alertSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  allergiesSection: {
    marginBottom: spacing.xl,
  },
  allergyCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  allergyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  allergyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  allergyIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  allergyDetails: {
    flex: 1,
  },
  allergyName: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  allergyType: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  allergySeverity: {
    alignItems: 'center',
  },
  severityIcon: {
    fontSize: 20,
    marginBottom: spacing.xs,
  },
  severityText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  symptomsSection: {
    marginBottom: spacing.md,
  },
  symptomsTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  symptomsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  symptomTag: {
    backgroundColor: colors.background,
    borderRadius: 20,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  symptomText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  notesSection: {
    marginBottom: spacing.md,
  },
  notesTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  notesText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  allergyActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.info + '20',
    borderRadius: dimensions.borderRadius,
    padding: spacing.sm,
  },
  editIcon: {
    fontSize: 16,
    color: colors.info,
    marginRight: spacing.xs,
  },
  editText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.info,
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.error + '20',
    borderRadius: dimensions.borderRadius,
    padding: spacing.sm,
  },
  deleteIcon: {
    fontSize: 16,
    color: colors.error,
    marginRight: spacing.xs,
  },
  deleteText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.error,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  emptyButton: {
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  emptyButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.surface,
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
  formInputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  typeOptions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeOption: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  typeOptionSelected: {
    backgroundColor: colors.primary + '20',
    borderColor: colors.primary,
  },
  typeIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  typeText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  typeTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  severityOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  severityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  severityOptionSelected: {
    backgroundColor: colors.primary + '20',
  },
  severityOptionIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  severityOptionText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  severityOptionTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
});

export default AllergiesScreen;
