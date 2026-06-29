import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import useEquityEdgeStore from '../store/equityEdgeStore';

const SettingsScreen = () => {
  const { settings, updateSettings } = useEquityEdgeStore();
  const [defaultVestingPeriod, setDefaultVestingPeriod] = React.useState(settings.defaultVestingPeriod.toString());
  const [defaultCliffPeriod, setDefaultCliffPeriod] = React.useState(settings.defaultCliffPeriod.toString());
  const [taxRate, setTaxRate] = React.useState((settings.taxRate * 100).toString());

  const handleUpdateSettings = () => {
    updateSettings({
      defaultVestingPeriod: parseInt(defaultVestingPeriod),
      defaultCliffPeriod: parseInt(defaultCliffPeriod),
      taxRate: parseFloat(taxRate) / 100,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryLight, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Customize your equity preferences</Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Default Vesting Period</Text>
            <Text style={styles.cardSubtitle}>Months until fully vested</Text>
            <TextInput
              style={styles.input}
              placeholder="48"
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
              value={defaultVestingPeriod}
              onChangeText={setDefaultVestingPeriod}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Default Cliff Period</Text>
            <Text style={styles.cardSubtitle}>Months before vesting begins</Text>
            <TextInput
              style={styles.input}
              placeholder="12"
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
              value={defaultCliffPeriod}
              onChangeText={setDefaultCliffPeriod}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Tax Rate</Text>
            <Text style={styles.cardSubtitle}>Estimated tax rate on exercised shares</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="22"
                placeholderTextColor={colors.textTertiary}
                keyboardType="numeric"
                value={taxRate}
                onChangeText={setTaxRate}
              />
              <Text style={styles.inputSuffix}>%</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleUpdateSettings}>
            <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.saveGradient}>
              <Text style={styles.saveText}>{icons.save} Save Settings</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Currency</Text>
            <Text style={styles.infoValue}>{settings.currency}</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Total Grants</Text>
            <Text style={styles.infoValue}>Synced with local storage</Text>
          </View>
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
  card: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.lg, borderWidth: 1, borderColor: colors.border },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary },
  cardSubtitle: { fontSize: fontSize.sm, color: colors.textSecondary, marginBottom: spacing.lg },
  input: { backgroundColor: colors.background, borderRadius: dimensions.borderRadius, padding: spacing.md, fontSize: fontSize.base, color: colors.textPrimary, borderWidth: 1, borderColor: colors.border },
  inputContainer: { flexDirection: 'row', alignItems: 'center' },
  inputSuffix: { fontSize: fontSize.base, color: colors.textSecondary, marginLeft: spacing.md },
  saveButton: { marginTop: spacing.lg },
  saveGradient: { borderRadius: dimensions.borderRadiusLarge, padding: spacing.lg, alignItems: 'center' },
  saveText: { fontSize: fontSize.base, fontWeight: '600', color: colors.textOnPrimary },
  infoCard: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoTitle: { fontSize: fontSize.base, color: colors.textSecondary },
  infoValue: { fontSize: fontSize.base, fontWeight: '600', color: colors.textPrimary },
});

export default SettingsScreen;
