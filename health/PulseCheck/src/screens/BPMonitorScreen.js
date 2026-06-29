import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useVitalsStore } from '../store/vitalsStore';
import TextIcon from '../components/TextIcon';

const BPMonitorScreen = () => {
  const { bpHistory, addBP, getBPCategory } = useVitalsStore();
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleAddBP = () => {
    const sys = parseInt(systolic, 10);
    const dia = parseInt(diastolic, 10);
    
    if (isNaN(sys) || isNaN(dia) || sys < 50 || sys > 250 || dia < 30 || dia > 150) {
      Alert.alert('Invalid Reading', 'Please enter valid BP values');
      return;
    }
    
    if (dia >= sys) {
      Alert.alert('Invalid Reading', 'Diastolic must be lower than systolic');
      return;
    }
    
    addBP(sys, dia);
    setSystolic('');
    setDiastolic('');
    setShowAddForm(false);
  };
  
  const getLatestBP = () => {
    if (bpHistory.length === 0) return null;
    return bpHistory[bpHistory.length - 1];
  };
  
  const latest = getLatestBP();
  const category = latest ? getBPCategory(latest.systolic, latest.diastolic) : null;
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.bloodPressure, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>BP Monitor</Text>
            <Text style={styles.subtitle}>Track your blood pressure</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Latest Reading */}
          {latest && (
            <View style={styles.latestCard}>
              <View style={styles.latestHeader}>
                <TextIcon name={icons.bloodPressure} size={32} color={colors.bloodPressure} />
                <Text style={styles.latestLabel}>Latest Reading</Text>
              </View>
              <View style={styles.bpDisplay}>
                <Text style={styles.bpValue}>{latest.systolic}</Text>
                <Text style={styles.bpDivider}>/</Text>
                <Text style={styles.bpValue}>{latest.diastolic}</Text>
              </View>
              <View style={[styles.categoryBadge, { backgroundColor: category?.color + '20' }]}>
                <Text style={[styles.categoryText, { color: category?.color }]}>
                  {category?.label || 'Unknown'}
                </Text>
              </View>
              <Text style={styles.latestTime}>
                {new Date(latest.timestamp).toLocaleString()}
              </Text>
            </View>
          )}
          
          {/* Add New Reading */}
          <View style={styles.addSection}>
            <TouchableOpacity 
              style={styles.addBtn}
              onPress={() => setShowAddForm(!showAddForm)}
            >
              <TextIcon name={showAddForm ? icons.close : icons.add} size={24} color={colors.surface} />
              <Text style={styles.addBtnText}>
                {showAddForm ? 'Cancel' : 'Add New Reading'}
              </Text>
            </TouchableOpacity>
            
            {showAddForm && (
              <View style={styles.formCard}>
                <Text style={styles.formTitle}>Enter Blood Pressure</Text>
                <View style={styles.inputRow}>
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Systolic</Text>
                    <TextInput
                      style={styles.input}
                      value={systolic}
                      onChangeText={setSystolic}
                      keyboardType="number-pad"
                      placeholder="120"
                      maxLength={3}
                    />
                  </View>
                  <Text style={styles.inputDivider}>/</Text>
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Diastolic</Text>
                    <TextInput
                      style={styles.input}
                      value={diastolic}
                      onChangeText={setDiastolic}
                      keyboardType="number-pad"
                      placeholder="80"
                      maxLength={3}
                    />
                  </View>
                </View>
                <TouchableOpacity style={styles.saveBtn} onPress={handleAddBP}>
                  <Text style={styles.saveBtnText}>Save Reading</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
          
          {/* BP Categories Guide */}
          <View style={styles.guideSection}>
            <Text style={styles.sectionTitle}>BP Categories</Text>
            <View style={styles.guideCard}>
              <View style={styles.guideItem}>
                <View style={[styles.guideDot, { backgroundColor: '#10B981' }]} />
                <Text style={styles.guideLabel}>Normal</Text>
                <Text style={styles.guideRange}>&lt; 120 / &lt; 80</Text>
              </View>
              <View style={styles.guideItem}>
                <View style={[styles.guideDot, { backgroundColor: '#F59E0B' }]} />
                <Text style={styles.guideLabel}>Elevated</Text>
                <Text style={styles.guideRange}>120-129 / &lt; 80</Text>
              </View>
              <View style={styles.guideItem}>
                <View style={[styles.guideDot, { backgroundColor: '#F97316' }]} />
                <Text style={styles.guideLabel}>Stage 1</Text>
                <Text style={styles.guideRange}>130-139 / 80-89</Text>
              </View>
              <View style={styles.guideItem}>
                <View style={[styles.guideDot, { backgroundColor: '#EF4444' }]} />
                <Text style={styles.guideLabel}>Stage 2</Text>
                <Text style={styles.guideRange}>140-180 / 90-120</Text>
              </View>
              <View style={styles.guideItem}>
                <View style={[styles.guideDot, { backgroundColor: '#7F1D1D' }]} />
                <Text style={styles.guideLabel}>Crisis</Text>
                <Text style={styles.guideRange}>&gt; 180 / &gt; 120</Text>
              </View>
            </View>
          </View>
          
          {/* History */}
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>History</Text>
            {bpHistory.length === 0 ? (
              <View style={styles.emptyCard}>
                <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                <Text style={styles.emptyText}>No BP readings yet</Text>
              </View>
            ) : (
              bpHistory.slice().reverse().map((reading) => {
                const cat = getBPCategory(reading.systolic, reading.diastolic);
                return (
                  <View key={reading.id} style={styles.historyItem}>
                    <View style={styles.historyLeft}>
                      <View style={[styles.historyDot, { backgroundColor: cat?.color }]} />
                      <View>
                        <Text style={styles.historyBP}>
                          {reading.systolic}/{reading.diastolic}
                        </Text>
                        <Text style={styles.historyCategory}>{cat?.label}</Text>
                      </View>
                    </View>
                    <Text style={styles.historyTime}>
                      {new Date(reading.timestamp).toLocaleDateString()}
                    </Text>
                  </View>
                );
              })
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
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  latestCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  latestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  latestLabel: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  bpDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  bpValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  bpDivider: {
    fontSize: 40,
    color: colors.textSecondary,
  },
  categoryBadge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginTop: spacing.md,
  },
  categoryText: {
    fontSize: fontSize.base,
    fontWeight: '600',
  },
  latestTime: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  addSection: {
    marginTop: spacing.lg,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bloodPressure,
    padding: spacing.lg,
    borderRadius: dimensions.borderRadius,
    gap: spacing.sm,
  },
  addBtnText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.surface,
  },
  formCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginTop: spacing.md,
    ...layout.shadow,
  },
  formTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  inputContainer: {
    flex: 1,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: dimensions.borderRadiusSmall,
    padding: spacing.md,
    fontSize: fontSize.xl,
    textAlign: 'center',
  },
  inputDivider: {
    fontSize: 24,
    color: colors.textSecondary,
    paddingBottom: spacing.md,
  },
  saveBtn: {
    backgroundColor: colors.bloodPressure,
    padding: spacing.md,
    borderRadius: dimensions.borderRadiusSmall,
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.surface,
  },
  guideSection: {
    marginTop: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  guideCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  guideItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  guideDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  guideLabel: {
    flex: 1,
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  guideRange: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  historySection: {
    marginTop: spacing.xl,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  emptyText: {
    fontSize: fontSize.base,
    color: colors.textMuted,
    marginTop: spacing.md,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  historyDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  historyBP: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  historyCategory: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  historyTime: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});

export default BPMonitorScreen;
