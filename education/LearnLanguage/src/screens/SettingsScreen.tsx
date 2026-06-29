import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import useLearnLanguageStore from '../store/learnLanguageStore';

const SettingsScreen = () => {
  const { settings, updateSettings } = useLearnLanguageStore();
  const [dailyGoal, setDailyGoal] = React.useState(settings.dailyGoal.toString());
  const [reminderTime, setReminderTime] = React.useState(settings.reminderTime);

  const handleUpdateSettings = () => {
    updateSettings({
      dailyGoal: parseInt(dailyGoal),
      reminderTime,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryLight, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Customize your learning experience</Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Target Language</Text>
            <Text style={styles.cardValue}>{settings.targetLanguage}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Daily Goal</Text>
            <Text style={styles.cardSubtitle}>Cards to review daily</Text>
            <TextInput
              style={styles.input}
              placeholder="20"
              placeholderTextColor={colors.textTertiary}
              keyboardType="numeric"
              value={dailyGoal}
              onChangeText={setDailyGoal}
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Reminder Time</Text>
            <Text style={styles.cardSubtitle}>Daily study reminder</Text>
            <TextInput
              style={styles.input}
              placeholder="09:00"
              placeholderTextColor={colors.textTertiary}
              value={reminderTime}
              onChangeText={setReminderTime}
            />
          </View>

          <TouchableOpacity style={styles.toggleCard}>
            <Text style={styles.toggleTitle}>Enable Audio</Text>
            <Text style={[styles.toggleValue, { color: settings.enableAudio ? colors.success : colors.textSecondary }]}>
              {settings.enableAudio ? 'ON' : 'OFF'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toggleCard} onPress={() => updateSettings({ autoPlayAudio: !settings.autoPlayAudio })}>
            <Text style={styles.toggleTitle}>Auto-Play Audio</Text>
            <Text style={[styles.toggleValue, { color: settings.autoPlayAudio ? colors.success : colors.textSecondary }]}>
              {settings.autoPlayAudio ? 'ON' : 'OFF'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toggleCard} onPress={() => updateSettings({ spacedRepetitionEnabled: !settings.spacedRepetitionEnabled })}>
            <Text style={styles.toggleTitle}>Spaced Repetition</Text>
            <Text style={[styles.toggleValue, { color: settings.spacedRepetitionEnabled ? colors.success : colors.textSecondary }]}>
              {settings.spacedRepetitionEnabled ? 'ON' : 'OFF'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.toggleCard} onPress={() => updateSettings({ notificationEnabled: !settings.notificationEnabled })}>
            <Text style={styles.toggleTitle}>Notifications</Text>
            <Text style={[styles.toggleValue, { color: settings.notificationEnabled ? colors.success : colors.textSecondary }]}>
              {settings.notificationEnabled ? 'ON' : 'OFF'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.saveButton} onPress={handleUpdateSettings}>
            <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.saveGradient}>
              <Text style={styles.saveText}>{icons.save} Save Settings</Text>
            </LinearGradient>
          </TouchableOpacity>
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
  cardValue: { fontSize: fontSize.base, color: colors.primary, marginTop: spacing.sm },
  cardSubtitle: { fontSize: fontSize.sm, color: colors.textSecondary, marginBottom: spacing.lg },
  input: { backgroundColor: colors.background, borderRadius: dimensions.borderRadius, padding: spacing.md, fontSize: fontSize.base, color: colors.textPrimary, borderWidth: 1, borderColor: colors.border },
  toggleCard: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  toggleTitle: { fontSize: fontSize.base, color: colors.textPrimary },
  toggleValue: { fontSize: fontSize.base, fontWeight: '600' },
  saveButton: { marginTop: spacing.lg },
  saveGradient: { borderRadius: dimensions.borderRadiusLarge, padding: spacing.lg, alignItems: 'center' },
  saveText: { fontSize: fontSize.base, fontWeight: '600', color: colors.textOnPrimary },
});

export default SettingsScreen;
