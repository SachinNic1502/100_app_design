import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useTaxTallyStore from '../store/taxTallyStore';

const DeductionsScreen = () => {
  const { deductions, addDeduction, deleteDeduction } = useTaxTallyStore();
  const [name, setName] = React.useState('');
  const [amount, setAmount] = React.useState('');
  const [category, setCategory] = React.useState<'business' | 'travel' | 'equipment' | 'software' | 'home' | 'education' | 'health' | 'other'>('business');

  const handleAddDeduction = () => {
    if (!name.trim() || !amount) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    addDeduction({
      name: name.trim(),
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString(),
      isRecurring: false,
    });
    setName('');
    setAmount('');
    Alert.alert('Success', 'Deduction added');
  };

  const CategoryButton = ({ selectedCategory, label, onPress }: { selectedCategory: string; label: string; onPress: () => void }) => (
    <TouchableOpacity 
      style={[styles.categoryButton, category === selectedCategory && styles.categoryButtonSelected]} 
      onPress={onPress}
    >
      <Text style={[styles.categoryButtonText, category === selectedCategory && styles.categoryButtonTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const DeductionCard = ({ deduction }: { deduction: any }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardLeft}>
          <LinearGradient colors={colors.warningGradient as readonly string[]} style={styles.cardIcon}>
            <Text style={styles.cardIconText}>{icons.deductions}</Text>
          </LinearGradient>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{deduction.name}</Text>
            <Text style={styles.cardCategory}>{deduction.category}</Text>
          </View>
        </View>
        <View style={styles.cardRight}>
          <Text style={styles.cardAmount}>${deduction.amount.toFixed(2)}</Text>
          <TouchableOpacity onPress={() => deleteDeduction(deduction.id)} style={styles.deleteButton}>
            <Text style={styles.deleteText}>{icons.delete}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.cardDate}>{new Date(deduction.date).toLocaleDateString()}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView>
        <LinearGradient colors={['#6366F1', '#818CF8', '#A5B4FC']} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Deductions</Text>
            <Text style={styles.headerSubtitle}>Track tax-deductible expenses</Text>
            <View style={styles.headerStats}>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>
                  ${deductions.reduce((sum, ded) => sum + ded.amount, 0).toFixed(2)}
                </Text>
                <Text style={styles.headerStatLabel}>Total Deductions</Text>
              </View>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>{deductions.length}</Text>
                <Text style={styles.headerStatLabel}>Expenses</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Add Deduction</Text>
            
            <View style={styles.categorySelector}>
              <CategoryButton selectedCategory="business" label="Business" onPress={() => setCategory('business')} />
              <CategoryButton selectedCategory="travel" label="Travel" onPress={() => setCategory('travel')} />
              <CategoryButton selectedCategory="equipment" label="Equipment" onPress={() => setCategory('equipment')} />
              <CategoryButton selectedCategory="software" label="Software" onPress={() => setCategory('software')} />
              <CategoryButton selectedCategory="home" label="Home" onPress={() => setCategory('home')} />
              <CategoryButton selectedCategory="education" label="Education" onPress={() => setCategory('education')} />
              <CategoryButton selectedCategory="health" label="Health" onPress={() => setCategory('health')} />
              <CategoryButton selectedCategory="other" label="Other" onPress={() => setCategory('other')} />
            </View>

            <Text style={styles.formLabel}>Expense Name</Text>
            <TextInput 
              style={styles.input} 
              placeholder="e.g., Office supplies" 
              placeholderTextColor={colors.textMuted} 
              value={name} 
              onChangeText={setName} 
            />
            
            <Text style={styles.formLabel}>Amount</Text>
            <TextInput 
              style={styles.input} 
              placeholder="0.00" 
              placeholderTextColor={colors.textMuted} 
              keyboardType="numeric" 
              value={amount} 
              onChangeText={setAmount} 
            />
            
            <TouchableOpacity style={styles.addButton} onPress={handleAddDeduction}>
              <LinearGradient colors={['#6366F1', '#818CF8', '#A5B4FC']} style={styles.addGradient}>
                <Text style={styles.addText}>{icons.add} Add Deduction</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.historySection}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyTitle}>Deduction History</Text>
              <Text style={styles.historyCount}>{deductions.length} expenses</Text>
            </View>
            
            {deductions.length === 0 ? (
              <View style={styles.empty}>
                <LinearGradient colors={['#F59E0B', '#FBBF24']} style={styles.emptyIcon}>
                  <Text style={styles.emptyIconText}>{icons.deductions}</Text>
                </LinearGradient>
                <Text style={styles.emptyText}>No deductions recorded</Text>
                <Text style={styles.emptySubtext}>Start by adding your first deductible expense</Text>
              </View>
            ) : (
              deductions.map((deduction) => <DeductionCard key={deduction.id} deduction={deduction} />)
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: spacing.xxxl, paddingBottom: spacing.xxl, paddingHorizontal: spacing.lg },
  headerContent: { alignItems: 'center' },
  headerTitle: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.textOnPrimary, marginBottom: spacing.sm },
  headerSubtitle: { fontSize: fontSize.base, color: colors.textOnPrimary + 'CC', marginBottom: spacing.xl },
  headerStats: { flexDirection: 'row', gap: spacing.xl },
  headerStat: { alignItems: 'center' },
  headerStatValue: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.textOnPrimary },
  headerStatLabel: { fontSize: fontSize.sm, color: colors.textOnPrimary + 'CC' },
  content: { padding: spacing.lg, paddingTop: -spacing.xl },
  formCard: { 
    backgroundColor: colors.card, 
    borderRadius: dimensions.borderRadiusXXL, 
    padding: spacing.lg, 
    marginBottom: spacing.xl,
    ...layout.shadow,
  },
  formTitle: { fontSize: fontSize.lg, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.lg },
  categorySelector: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  categoryButton: { 
    backgroundColor: colors.backgroundSecondary, 
    borderRadius: dimensions.borderRadiusLarge, 
    paddingVertical: spacing.sm, 
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryButtonSelected: { 
    backgroundColor: colors.warning, 
    borderColor: colors.warning,
  },
  categoryButtonText: { fontSize: fontSize.sm, color: colors.textSecondary },
  categoryButtonTextSelected: { fontSize: fontSize.sm, color: colors.textOnPrimary, fontWeight: '600' },
  formLabel: { fontSize: fontSize.sm, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.sm },
  input: { 
    backgroundColor: colors.background, 
    borderRadius: dimensions.borderRadiusLarge, 
    padding: spacing.md, 
    fontSize: fontSize.base, 
    color: colors.textPrimary, 
    borderWidth: 1, 
    borderColor: colors.border, 
    marginBottom: spacing.lg,
  },
  addButton: { marginTop: spacing.md },
  addGradient: { borderRadius: dimensions.borderRadiusLarge, padding: spacing.lg, alignItems: 'center' },
  addText: { fontSize: fontSize.base, fontWeight: '600', color: colors.textOnPrimary },
  historySection: { marginBottom: spacing.xl },
  historyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.lg },
  historyTitle: { fontSize: fontSize.lg, fontWeight: '600', color: colors.textPrimary },
  historyCount: { fontSize: fontSize.sm, color: colors.textMuted },
  empty: { alignItems: 'center', paddingVertical: spacing.xxxl },
  emptyIcon: { 
    width: 64, 
    height: 64, 
    borderRadius: 32, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: spacing.lg 
  },
  emptyIconText: { fontSize: 32, color: colors.textOnPrimary },
  emptyText: { fontSize: fontSize.base, color: colors.textSecondary, marginBottom: spacing.sm },
  emptySubtext: { fontSize: fontSize.sm, color: colors.textMuted },
  card: { 
    backgroundColor: colors.card, 
    borderRadius: dimensions.borderRadiusXXL, 
    padding: spacing.lg, 
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  cardLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  cardIcon: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: spacing.md 
  },
  cardIconText: { fontSize: 20, color: colors.textOnPrimary },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: fontSize.base, fontWeight: '600', color: colors.textPrimary },
  cardCategory: { fontSize: fontSize.sm, color: colors.textMuted },
  cardRight: { alignItems: 'flex-end' },
  cardAmount: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.warning, marginBottom: spacing.sm },
  deleteButton: { padding: spacing.sm },
  deleteText: { fontSize: fontSize.sm, color: colors.danger },
  cardDate: { fontSize: fontSize.sm, color: colors.textMuted },
});

export default DeductionsScreen;
