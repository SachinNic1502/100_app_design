import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMeditationStore } from '../store/meditationStore';
import TextIcon from '../components/TextIcon';

const SettingsScreen = ({ navigation }) => {
  const {
    selectedSound,
    selectedDuration,
    reminderEnabled,
    reminderTime,
    setSound,
    setDuration,
    setReminder,
  } = useMeditationStore();

  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

  const sounds = [
    { id: 'rain', name: 'Rain', icon: icons.waterDrop },
    { id: 'ocean', name: 'Ocean Waves', icon: icons.waves },
    { id: 'forest', name: 'Forest', icon: icons.park },
    { id: 'soft-piano', name: 'Soft Piano', icon: icons.music },
    { id: 'bells', name: 'Meditation Bells', icon: icons.music },
  ];

  const durations = [
    { label: '3 minutes', value: 180 },
    { label: '5 minutes', value: 300 },
    { label: '10 minutes', value: 600 },
    { label: '15 minutes', value: 900 },
    { label: '20 minutes', value: 1200 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        {/* Sound Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Background Sound</Text>
          <View style={styles.optionsContainer}>
            {sounds.map((sound) => (
              <TouchableOpacity
                key={sound.id}
                style={[
                  styles.optionItem,
                  selectedSound === sound.id && styles.optionItemActive,
                ]}
                onPress={() => setSound(sound.id)}
              >
                <TextIcon 
                  name={sound.icon} 
                  size={20} 
                  color={selectedSound === sound.id ? colors.primary : colors.textSecondary} 
                />
                <Text style={[
                  styles.optionText,
                  selectedSound === sound.id && styles.optionTextActive,
                ]}>
                  {sound.name}
                </Text>
                {selectedSound === sound.id && (
                  <TextIcon name={icons.check} size={20} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Duration Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Default Duration</Text>
          <View style={styles.optionsContainer}>
            {durations.map((duration) => (
              <TouchableOpacity
                key={duration.value}
                style={[
                  styles.optionItem,
                  selectedDuration === duration.value && styles.optionItemActive,
                ]}
                onPress={() => setDuration(duration.value)}
              >
                <Text style={[
                  styles.optionText,
                  selectedDuration === duration.value && styles.optionTextActive,
                ]}>
                  {duration.label}
                </Text>
                {selectedDuration === duration.value && (
                  <TextIcon name={icons.check} size={20} color={colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Notification Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Daily Reminders</Text>
              <Text style={styles.settingSubtitle}>Get reminded to meditate</Text>
            </View>
            <Switch
              value={reminderEnabled}
              onValueChange={(value) => setReminder(value)}
              trackColor={{ false: colors.border, true: `${colors.primary}40` }}
              thumbColor={reminderEnabled ? colors.primary : colors.textMuted}
            />
          </View>
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Push Notifications</Text>
              <Text style={styles.settingSubtitle}>Enable app notifications</Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: `${colors.primary}40` }}
              thumbColor={notificationsEnabled ? colors.primary : colors.textMuted}
            />
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.aboutContainer}>
            <View style={styles.aboutItem}>
              <TextIcon name={icons.info} size={20} color={colors.textSecondary} />
              <Text style={styles.aboutText}>Version 1.0.0</Text>
            </View>
            <View style={styles.aboutItem}>
              <TextIcon name={icons.healing} size={20} color={colors.textSecondary} />
              <Text style={styles.aboutText}>Meditate & Mindfulness App</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    fontFamily: typography.headerFont,
  },
  section: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
    fontFamily: typography.subHeaderFont,
  },
  optionsContainer: {
    gap: spacing.sm,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  optionItemActive: {
    backgroundColor: `${colors.primary}20`,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  optionText: {
    flex: 1,
    marginLeft: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    fontFamily: typography.bodyFont,
  },
  optionTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
    fontFamily: typography.subHeaderFont,
  },
  settingSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontFamily: typography.bodyFont,
  },
  aboutContainer: {
    gap: spacing.md,
  },
  aboutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    ...layout.shadow,
  },
  aboutText: {
    marginLeft: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    fontFamily: typography.bodyFont,
  },
});

export default SettingsScreen;
