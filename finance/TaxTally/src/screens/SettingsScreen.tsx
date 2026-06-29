import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useTaxTallyStore from '../store/taxTallyStore';

const SettingsScreen = () => {
  const { settings, updateSettings } = useTaxTallyStore();
  const [taxRate, setTaxRate] = React.useState((settings.taxRate * 100).toString());
  const [selfEmploymentRate, setSelfEmploymentRate] = React.useState((settings.selfEmploymentTaxRate * 100).toString());

  const handleUpdateSettings = () => {
    updateSettings({
      taxRate: parseFloat(taxRate) / 100,
      selfEmploymentTaxRate: parseFloat(selfEmploymentRate) / 100,
    });
  };

  const SettingCard = ({ title, subtitle, value, onChangeText, placeholder, suffix }: {
    title: string;
    subtitle: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
    suffix: string;
  }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardLeft}>
          <LinearGradient colors={colors.infoGradient as readonly string[]} style={styles.cardIcon}>
            <Text style={styles.cardIconText}>{icons.settings}</Text>
          </LinearGradient>
          <View style={styles.cardInfo}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.cardSubtitle}>{subtitle}</Text>
          </View>
        </View>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          keyboardType="numeric"
          value={value}
          onChangeText={onChangeText}
        />
        <Text style={styles.inputSuffix}>{suffix}</Text>
      </View>
    </View>
  );

  const InfoCard = ({ title, value, icon }: { title: string; value: string; icon: string }) => (
    <View style={styles.infoCard}>
      <View style={styles.infoLeft}>
        <LinearGradient colors={colors.primaryGradient as readonly string[]} style={styles.infoIcon}>
          <Text style={styles.infoIconText}>{icon}</Text>
        </LinearGradient>
        <Text style={styles.infoTitle}>{title}</Text>
      </View>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView>
        <LinearGradient colors={['#6366F1', '#818CF8', '#A5B4FC']} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Settings</Text>
            <Text style={styles.headerSubtitle}>Customize your tax preferences</Text>
            <View style={styles.headerStats}>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>{(settings.taxRate * 100).toFixed(1)}%</Text>
                <Text style={styles.headerStatLabel}>Tax Rate</Text>
              </View>
              <View style={styles.headerStat}>
                <Text style={styles.headerStatValue}>{settings.taxYear}</Text>
                <Text style={styles.headerStatLabel}>Tax Year</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>Tax Configuration</Text>
            
            <SettingCard
              title="Federal Tax Rate"
              subtitle="Your estimated tax bracket"
              value={taxRate}
              onChangeText={setTaxRate}
              placeholder="22"
              suffix="%"
            />

            <SettingCard
              title="Self-Employment Tax"
              subtitle="Social Security + Medicare"
              value={selfEmploymentRate}
              onChangeText={setSelfEmploymentRate}
              placeholder="15.3"
              suffix="%"
            />
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleUpdateSettings}>
            <LinearGradient colors={['#6366F1', '#818CF8', '#A5B4FC']} style={styles.saveGradient}>
              <Text style={styles.saveText}>{icons.save} Save Settings</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Tax Information</Text>
            
            <InfoCard
              title="Tax Year"
              value={settings.taxYear}
              icon={icons.calendar}
            />

            <InfoCard
              title="Filing Status"
              value={settings.filingStatus.replace('_', ' ').toUpperCase()}
              icon={icons.user}
            />
          </View>

          <View style={styles.helpCard}>
            <LinearGradient colors={colors.infoGradient as readonly string[]} style={styles.helpHeader}>
              <Text style={styles.helpTitle}>Need Help?</Text>
            </LinearGradient>
            <View style={styles.helpContent}>
              <Text style={styles.helpText}>Consult with a tax professional for accurate tax calculations based on your specific situation.</Text>
              <TouchableOpacity style={styles.helpButton}>
                <Text style={styles.helpButtonText}>Learn More</Text>
              </TouchableOpacity>
            </View>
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
  settingsSection: { marginBottom: spacing.xl },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: '600', color: colors.textPrimary, marginBottom: spacing.lg },
  card: { 
    backgroundColor: colors.card, 
    borderRadius: dimensions.borderRadiusXXL, 
    padding: spacing.lg, 
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  cardHeader: { marginBottom: spacing.lg },
  cardLeft: { flexDirection: 'row', alignItems: 'center' },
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
  cardTitle: { fontSize: fontSize.lg, fontWeight: '600', color: colors.textPrimary },
  cardSubtitle: { fontSize: fontSize.sm, color: colors.textMuted },
  inputContainer: { flexDirection: 'row', alignItems: 'center' },
  input: { 
    flex: 1, 
    backgroundColor: colors.background, 
    borderRadius: dimensions.borderRadiusLarge, 
    padding: spacing.md, 
    fontSize: fontSize.base, 
    color: colors.textPrimary, 
    borderWidth: 1, 
    borderColor: colors.border,
  },
  inputSuffix: { fontSize: fontSize.base, color: colors.textSecondary, marginLeft: spacing.md, fontWeight: '600' },
  saveButton: { marginTop: spacing.lg, marginBottom: spacing.xl },
  saveGradient: { borderRadius: dimensions.borderRadiusXXL, padding: spacing.lg, alignItems: 'center', ...layout.shadow },
  saveText: { fontSize: fontSize.base, fontWeight: '600', color: colors.textOnPrimary },
  infoSection: { marginBottom: spacing.xl },
  infoCard: { 
    backgroundColor: colors.card, 
    borderRadius: dimensions.borderRadiusXXL, 
    padding: spacing.lg, 
    marginBottom: spacing.md,
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    ...layout.shadow,
  },
  infoLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  infoIcon: { 
    width: 32, 
    height: 32, 
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: spacing.md 
  },
  infoIconText: { fontSize: 16, color: colors.textOnPrimary },
  infoTitle: { fontSize: fontSize.base, color: colors.textSecondary },
  infoValue: { fontSize: fontSize.base, fontWeight: '600', color: colors.textPrimary },
  helpCard: { 
    borderRadius: dimensions.borderRadiusXXL, 
    overflow: 'hidden',
    ...layout.shadow,
  },
  helpHeader: { padding: spacing.lg, alignItems: 'center' },
  helpTitle: { fontSize: fontSize.lg, fontWeight: '600', color: colors.textOnPrimary },
  helpContent: { backgroundColor: colors.card, padding: spacing.lg },
  helpText: { fontSize: fontSize.base, color: colors.textSecondary, marginBottom: spacing.lg },
  helpButton: { 
    backgroundColor: colors.background, 
    borderRadius: dimensions.borderRadiusLarge, 
    padding: spacing.md, 
    alignItems: 'center' 
  },
  helpButtonText: { fontSize: fontSize.sm, color: colors.primary, fontWeight: '600' },
});

export default SettingsScreen;
