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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWeightStore } from '../store/weightStore';

const WeightScreen = ({ navigation }) => {
  const { 
    weights, 
    addWeight, 
    deleteWeight, 
    updateWeight,
    getWeightChange,
    getWeeklyAverage 
  } = useWeightStore();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWeight, setNewWeight] = useState('');
  const [newNote, setNewNote] = useState('');
  const [editingId, setEditingId] = useState(null);
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleAddWeight = () => {
    if (!newWeight || isNaN(newWeight)) {
      Alert.alert('Error', 'Please enter a valid weight');
      return;
    }
    
    if (editingId) {
      updateWeight(editingId, { 
        weight: parseFloat(newWeight), 
        note: newNote 
      });
      setEditingId(null);
    } else {
      addWeight(parseFloat(newWeight), newNote);
    }
    
    setNewWeight('');
    setNewNote('');
    setShowAddForm(false);
  };
  
  const handleEditWeight = (weight) => {
    setNewWeight(weight.weight.toString());
    setNewNote(weight.note || '');
    setEditingId(weight.id);
    setShowAddForm(true);
  };
  
  const handleDeleteWeight = (id) => {
    Alert.alert(
      'Delete Weight',
      'Are you sure you want to delete this weight record?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteWeight(id)
        },
      ]
    );
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };
  
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };
  
  const getStats = () => {
    if (weights.length === 0) return { avg: 0, min: 0, max: 0, change: 0 };
    
    const weightValues = weights.map(w => w.weight);
    const avg = weightValues.reduce((a, b) => a + b, 0) / weightValues.length;
    const min = Math.min(...weightValues);
    const max = Math.max(...weightValues);
    const change = getWeightChange(30); // 30 day change
    
    return { avg, min, max, change };
  };
  
  const stats = getStats();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Weight Log</Text>
            <Text style={styles.subtitle}>Track your weight over time</Text>
            <TouchableOpacity 
              style={styles.addBtn}
              onPress={() => setShowAddForm(true)}
            >
              <Text style={styles.addBtnText}>+ Add Weight</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Stats Overview */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>30-Day Statistics</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Average</Text>
                <Text style={styles.statValue}>{stats.avg.toFixed(1)} kg</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Min</Text>
                <Text style={styles.statValue}>{stats.min.toFixed(1)} kg</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Max</Text>
                <Text style={styles.statValue}>{stats.max.toFixed(1)} kg</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statLabel}>Change</Text>
                <Text style={[styles.statValue, { 
                  color: stats.change < 0 ? colors.success : stats.change > 0 ? colors.error : colors.textSecondary 
                }]}>
                  {stats.change > 0 ? '+' : ''}{stats.change.toFixed(1)} kg
                </Text>
              </View>
            </View>
          </View>
          
          {/* Add Weight Form */}
          {showAddForm && (
            <View style={styles.addForm}>
              <Text style={styles.formTitle}>
                {editingId ? 'Edit Weight' : 'Add New Weight'}
              </Text>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Weight (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={newWeight}
                  onChangeText={setNewWeight}
                  placeholder="Enter weight"
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Note (optional)</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={newNote}
                  onChangeText={setNewNote}
                  placeholder="Add a note..."
                  multiline
                />
              </View>
              <View style={styles.formActions}>
                <TouchableOpacity 
                  style={[styles.formBtn, styles.cancelBtn]}
                  onPress={() => {
                    setShowAddForm(false);
                    setEditingId(null);
                    setNewWeight('');
                    setNewNote('');
                  }}
                >
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.formBtn, styles.saveBtn]}
                  onPress={handleAddWeight}
                >
                  <Text style={styles.saveBtnText}>
                    {editingId ? 'Update' : 'Save'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          
          {/* Weight History */}
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>
              Weight History ({weights.length} records)
            </Text>
            {weights.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.weight}</Text>
                <Text style={styles.emptyText}>No weight records yet</Text>
                <Text style={styles.emptySubtext}>Start tracking your weight journey</Text>
              </View>
            ) : (
              weights.map((weight, index) => (
                <View key={weight.id} style={styles.weightItem}>
                  <View style={styles.weightInfo}>
                    <View style={styles.weightHeader}>
                      <Text style={styles.weightValue}>{weight.weight} kg</Text>
                      <View style={styles.weightActions}>
                        <TouchableOpacity 
                          style={styles.actionBtn}
                          onPress={() => handleEditWeight(weight)}
                        >
                          <Text style={styles.actionBtnText}>✏️</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                          style={styles.actionBtn}
                          onPress={() => handleDeleteWeight(weight.id)}
                        >
                          <Text style={styles.actionBtnText}>🗑️</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                    <Text style={styles.weightDate}>
                      {formatDate(weight.date)} at {formatTime(weight.date)}
                    </Text>
                    {weight.note && (
                      <Text style={styles.weightNote}>{weight.note}</Text>
                    )}
                  </View>
                  {index < weights.length - 1 && (
                    <View style={styles.weightChange}>
                      <Text style={styles.changeIcon}>
                        {weight.weight - weights[index + 1].weight > 0 ? '📈' : '📉'}
                      </Text>
                      <Text style={styles.changeText}>
                        {Math.abs(weight.weight - weights[index + 1].weight).toFixed(1)} kg
                      </Text>
                    </View>
                  )}
                </View>
              ))
            )}
          </View>
        </Animated.View>
      </ScrollView>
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
  statsSection: {
    marginBottom: spacing.xl,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadow,
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  addForm: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...layout.shadow,
  },
  formTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    backgroundColor: colors.background,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  formActions: {
    flexDirection: 'row',
    gap: spacing.sm,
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
  historySection: {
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
  weightItem: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  weightInfo: {
    marginBottom: spacing.sm,
  },
  weightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  weightValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  weightActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionBtn: {
    padding: spacing.sm,
  },
  actionBtnText: {
    fontSize: 16,
  },
  weightDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  weightNote: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  weightChange: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  changeIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  changeText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});

export default WeightScreen;
