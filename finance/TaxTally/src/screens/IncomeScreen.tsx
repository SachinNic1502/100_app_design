import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useTaxTallyStore from '../store/taxTallyStore';

const IncomeScreen = () => {
  const { incomes, addIncome, deleteIncome } = useTaxTallyStore();
  const [source, setSource] = React.useState('');
  const [amount, setAmount] = React.useState('');
  const [type, setType] = React.useState<'freelance' | 'salary' | 'consulting' | 'other'>('freelance');

  const handleAddIncome = () => {
    if (!source.trim() || !amount) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    addIncome({
      source: source.trim(),
      amount: parseFloat(amount),
      type,
      date: new Date().toISOString(),
      isGross: true,
      taxWithheld: 0,
    });
    setSource('');
    setAmount('');
    Alert.alert('Success', 'Income added');
  };

  const TypeButton = ({ selectedType, label, onPress }: { selectedType: string; label: string; onPress: () => void }) => (
    <TouchableOpacity 
      style={[styles.typeButton, type === selectedType && styles.typeButtonSelected]} 
      onPress={onPress}
    >
      <Text style={[styles.typeButtonText, type === selectedType && styles.typeButtonTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const IncomeCard = ({ income }: { income: any }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardLeft}>
          <LinearGradient colors={['#10B981', '#34D399']} style={styles.cardIcon}>
            <Text style={styles.cardIconText}>{icons.income}</Text>
          </LinearGradient>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{income.source}</Text>
            <Text style={styles.cardType}>{income.type}</Text>
          </View>
        </View>
        <View style={styles.cardRight}>
          <Text style={styles.cardAmount}>${income.amount.toFixed(2)}</Text>
          <TouchableOpacity onPress={() => deleteIncome(income.id)} style={styles.deleteButton}>
            <Text style={styles.deleteText}>{icons.delete}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.cardDate}>{new Date(income.date).toLocaleDateString()}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView>
        <LinearGradient colors={['#6366F1', '#818CF8', '#A5B4FC']} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Income</Text>
            <Text style={styles.headerSubtitle}>Track your earnings</Text>
            <View style={styles.headerStats}>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>
                  ${incomes.reduce((sum, inc) => sum + inc.amount, 0).toFixed(2)}
                </Text>
                <Text style={styles.headerStatLabel}>Total Income</Text>
              </View>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>{incomes.length}</Text>
                <Text style={styles.headerStatLabel}>Transactions</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Add Income</Text>
            
            <View style={styles.typeSelector}>
              <TypeButton selectedType="freelance" label="Freelance" onPress={() => setType('freelance')} />
              <TypeButton selectedType="salary" label="Salary" onPress={() => setType('salary')} />
              <TypeButton selectedType="consulting" label="Consulting" onPress={() => setType('consulting')} />
              <TypeButton selectedType="other" label="Other" onPress={() => setType('other')} />
            </View>

            <Text style={styles.formLabel}>Source</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Client name or source" 
              placeholderTextColor={colors.textMuted} 
              value={source} 
              onChangeText={setSource} 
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
            
            <TouchableOpacity style={styles.addButton} onPress={handleAddIncome}>
              <LinearGradient colors={['#6366F1', '#818CF8', '#A5B4FC']} style={styles.addGradient}>
                <Text style={styles.addText}>{icons.add} Add Income</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.historySection}>
            <View style={styles.historyHeader}>
              <Text style={styles.historyTitle}>Income History</Text>
              <Text style={styles.historyCount}>{incomes.length} transactions</Text>
            </View>
            
            {incomes.length === 0 ? (
              <View style={styles.empty}>
                <LinearGradient colors={['#3B82F6', '#60A5FA']} style={styles.emptyIcon}>
                  <Text style={styles.emptyIconText}>{icons.income}</Text>
                </LinearGradient>
                <Text style={styles.emptyText}>No income recorded</Text>
                <Text style={styles.emptySubtext}>Start by adding your first income entry</Text>
              </View>
            ) : (
              incomes.map((income) => <IncomeCard key={income.id} income={income} />)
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
  typeSelector: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  typeButton: { 
    backgroundColor: colors.backgroundSecondary, 
    borderRadius: dimensions.borderRadiusLarge, 
    paddingVertical: spacing.sm, 
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  typeButtonSelected: { 
    backgroundColor: colors.primary, 
    borderColor: colors.primary,
  },
  typeButtonText: { fontSize: fontSize.sm, color: colors.textSecondary },
  typeButtonTextSelected: { fontSize: fontSize.sm, color: colors.textOnPrimary, fontWeight: '600' },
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
  cardType: { fontSize: fontSize.sm, color: colors.textMuted },
  cardRight: { alignItems: 'flex-end' },
  cardAmount: { fontSize: fontSize.xl, fontWeight: 'bold', color: colors.success, marginBottom: spacing.sm },
  deleteButton: { padding: spacing.sm },
  deleteText: { fontSize: fontSize.sm, color: colors.danger },
  cardDate: { fontSize: fontSize.sm, color: colors.textMuted },
});

export default IncomeScreen;
