import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMindfulnessStore } from '../store/mindfulnessStore';

const JournalScreen = ({ navigation }) => {
  const { journalEntries, addJournalEntry, updateJournalEntry, deleteJournalEntry } = useMindfulnessStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [entryText, setEntryText] = useState('');
  const [entryMood, setEntryMood] = useState('happy');
  const [editingEntry, setEditingEntry] = useState(null);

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

  const openNewEntry = () => {
    setEntryText('');
    setEntryMood('happy');
    setEditingEntry(null);
    setModalVisible(true);
  };

  const openEditEntry = (entry) => {
    setEntryText(entry.text);
    setEntryMood(entry.mood || 'happy');
    setEditingEntry(entry);
    setModalVisible(true);
  };

  const saveEntry = () => {
    if (!entryText.trim()) {
      Alert.alert('Empty Entry', 'Please write something in your journal.');
      return;
    }

    if (editingEntry) {
      updateJournalEntry(editingEntry.id, { text: entryText, mood: entryMood });
    } else {
      addJournalEntry({ text: entryText, mood: entryMood });
    }

    setModalVisible(false);
    setEntryText('');
    setEditingEntry(null);
  };

  const confirmDelete = (entry) => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this journal entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteJournalEntry(entry.id),
        },
      ]
    );
  };

  const moodEmojis = {
    happy: icons.happy,
    relaxed: icons.relaxed,
    peaceful: icons.peaceful,
    grateful: icons.grateful,
    love: icons.love,
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerIcon}>{icons.journal}</Text>
            <Text style={styles.headerTitle}>Mindfulness Journal</Text>
            <Text style={styles.headerSubtitle}>Reflect on your day</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Add Entry Button */}
          <TouchableOpacity style={styles.addButton} onPress={openNewEntry}>
            <Text style={styles.addIcon}>{icons.pen}</Text>
            <Text style={styles.addText}>New Entry</Text>
          </TouchableOpacity>

          {/* Journal Entries */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Entries</Text>
            {journalEntries.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>{icons.diary}</Text>
                <Text style={styles.emptyText}>No journal entries yet</Text>
                <Text style={styles.emptySubtext}>Start writing to track your mindfulness journey</Text>
              </View>
            ) : (
              journalEntries
                .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                .map((entry) => (
                  <TouchableOpacity
                    key={entry.id}
                    style={styles.entryCard}
                    onPress={() => openEditEntry(entry)}
                    onLongPress={() => confirmDelete(entry)}
                  >
                    <View style={styles.entryHeader}>
                      <Text style={styles.entryMood}>{moodEmojis[entry.mood] || icons.happy}</Text>
                      <Text style={styles.entryDate}>{formatDate(entry.timestamp)}</Text>
                    </View>
                    <Text style={styles.entryText}>{entry.text}</Text>
                    <Text style={styles.entryHint}>Tap to edit • Long press to delete</Text>
                  </TouchableOpacity>
                ))
            )}
          </View>

          {/* Tips */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>{icons.tip} Journaling Tips</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Write about your feelings and experiences</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Practice gratitude by listing 3 things you're thankful for</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Reflect on your mindfulness practice</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>Be honest and non-judgmental with yourself</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Modal */}
      {modalVisible && (
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>{editingEntry ? 'Edit Entry' : 'New Entry'}</Text>
              <TouchableOpacity onPress={saveEntry}>
                <Text style={styles.saveText}>Save</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              <View style={styles.moodSelector}>
                <Text style={styles.moodLabel}>How are you feeling?</Text>
                <View style={styles.moodOptions}>
                  {Object.entries(moodEmojis).map(([mood, emoji]) => (
                    <TouchableOpacity
                      key={mood}
                      style={[
                        styles.moodOption,
                        entryMood === mood && styles.moodOptionSelected,
                      ]}
                      onPress={() => setEntryMood(mood)}
                    >
                      <Text style={styles.moodEmoji}>{emoji}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.textInputContainer}>
                <Text style={styles.textInputLabel}>Write your thoughts...</Text>
                <TextInput
                  style={styles.textInput}
                  value={entryText}
                  onChangeText={setEntryText}
                  placeholder="What's on your mind?"
                  multiline
                  numberOfLines={6}
                  textAlignVertical="top"
                />
              </View>
            </ScrollView>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  addIcon: {
    fontSize: 20,
    color: colors.surface,
    marginRight: spacing.sm,
  },
  addText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.surface,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  emptyState: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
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
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtext: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  entryCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  entryMood: {
    fontSize: 24,
  },
  entryDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  entryText: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  entryHint: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  tipsCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  tipsTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  tipBullet: {
    fontSize: fontSize.lg,
    color: colors.primary,
    marginRight: spacing.sm,
    lineHeight: 24,
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.card,
    borderTopLeftRadius: dimensions.borderRadiusLarge,
    borderTopRightRadius: dimensions.borderRadiusLarge,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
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
    padding: spacing.lg,
  },
  moodSelector: {
    marginBottom: spacing.lg,
  },
  moodLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  moodOptions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  moodOption: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodOptionSelected: {
    backgroundColor: colors.primary + '30',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  moodEmoji: {
    fontSize: 24,
  },
  textInputContainer: {
    marginBottom: spacing.lg,
  },
  textInputLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  textInput: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 150,
  },
});

export default JournalScreen;
