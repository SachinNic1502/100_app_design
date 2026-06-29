import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import useEquityEdgeStore from '../store/equityEdgeStore';

const GrantsScreen = () => {
  const { grants, addGrant, deleteGrant } = useEquityEdgeStore();
  const [companyName, setCompanyName] = React.useState('');
  const [totalShares, setTotalShares] = React.useState('');
  const [grantPrice, setGrantPrice] = React.useState('');
  const [currentPrice, setCurrentPrice] = React.useState('');

  const handleAddGrant = () => {
    if (!companyName.trim() || !totalShares || !grantPrice || !currentPrice) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    addGrant({
      type: 'options',
      companyName: companyName.trim(),
      grantDate: new Date().toISOString(),
      totalShares: parseFloat(totalShares),
      grantPrice: parseFloat(grantPrice),
      currentPrice: parseFloat(currentPrice),
      vestingSchedule: 'monthly',
      vestingPeriod: 48,
      cliffPeriod: 12,
      exercisedShares: 0,
      status: 'active',
    });
    setCompanyName('');
    setTotalShares('');
    setGrantPrice('');
    setCurrentPrice('');
    Alert.alert('Success', 'Grant added');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryLight, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>Equity Grants</Text>
          <Text style={styles.headerSubtitle}>Track your stock options and RSUs</Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.formCard}>
            <Text style={styles.formLabel}>Company Name</Text>
            <TextInput style={styles.input} placeholder="e.g., TechCorp Inc." placeholderTextColor={colors.textTertiary} value={companyName} onChangeText={setCompanyName} />
            <Text style={styles.formLabel}>Total Shares</Text>
            <TextInput style={styles.input} placeholder="e.g., 1000" placeholderTextColor={colors.textTertiary} keyboardType="numeric" value={totalShares} onChangeText={setTotalShares} />
            <Text style={styles.formLabel}>Grant Price ($)</Text>
            <TextInput style={styles.input} placeholder="e.g., 10.00" placeholderTextColor={colors.textTertiary} keyboardType="numeric" value={grantPrice} onChangeText={setGrantPrice} />
            <Text style={styles.formLabel}>Current Price ($)</Text>
            <TextInput style={styles.input} placeholder="e.g., 50.00" placeholderTextColor={colors.textTertiary} keyboardType="numeric" value={currentPrice} onChangeText={setCurrentPrice} />
            <TouchableOpacity style={styles.addButton} onPress={handleAddGrant}>
              <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.addGradient}>
                <Text style={styles.addText}>{icons.add} Add Grant</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Your Grants</Text>
          {grants.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>{icons.grants}</Text>
              <Text style={styles.emptyText}>No grants recorded</Text>
            </View>
          ) : (
            grants.map((grant) => (
              <View key={grant.id} style={styles.card}>
                <Text style={styles.cardTitle}>{grant.companyName}</Text>
                <Text style={styles.cardShares}>{grant.totalShares} shares</Text>
                <Text style={styles.cardPrice}>Grant: ${grant.grantPrice.toFixed(2)} | Current: ${grant.currentPrice.toFixed(2)}</Text>
                <Text style={[styles.cardStatus, { color: grant.status === 'active' ? colors.success : colors.textSecondary }]}>
                  {grant.status.toUpperCase()}
                </Text>
                <TouchableOpacity onPress={() => deleteGrant(grant.id)}>
                  <Text style={styles.delete}>{icons.delete} Delete</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.xl, paddingBottom: spacing.xxl },
  headerTitle: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.textOnPrimary },
  headerSubtitle: { fontSize: fontSize.base, color: colors.textOnPrimary + 'CC', marginTop: spacing.xs },
  content: { padding: spacing.lg },
  formCard: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.xl, borderWidth: 1, borderColor: colors.border },
  formLabel: { fontSize: fontSize.sm, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.sm },
  input: { backgroundColor: colors.background, borderRadius: dimensions.borderRadius, padding: spacing.md, fontSize: fontSize.base, color: colors.textPrimary, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.lg },
  addButton: { marginTop: spacing.md },
  addGradient: { borderRadius: dimensions.borderRadiusLarge, padding: spacing.lg, alignItems: 'center' },
  addText: { fontSize: fontSize.base, fontWeight: '600', color: colors.textOnPrimary },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary, marginBottom: spacing.lg },
  empty: { alignItems: 'center', paddingVertical: spacing.xxxl },
  emptyIcon: { fontSize: 48, marginBottom: spacing.md },
  emptyText: { fontSize: fontSize.base, color: colors.textSecondary },
  card: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary },
  cardShares: { fontSize: fontSize.base, color: colors.textSecondary },
  cardPrice: { fontSize: fontSize.sm, color: colors.textSecondary },
  cardStatus: { fontSize: fontSize.sm, fontWeight: '600', marginTop: spacing.sm },
  delete: { fontSize: fontSize.sm, color: colors.danger, marginTop: spacing.sm },
});

export default GrantsScreen;
