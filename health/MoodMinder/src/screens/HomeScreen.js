import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMoodStore, MOODS, EMOTIONS, ACTIVITIES } from '../store/moodStore';
import TextIcon from '../components/TextIcon';

const HomeScreen = () => {
  const { 
    todayMood, 
    todayEmotions, 
    todayNote, 
    todayActivities,
    currentStreak,
    setMood, 
    toggleEmotion, 
    setNote,
    toggleActivity,
    isLoggedToday,
  } = useMoodStore();
  
  const [noteText, setNoteText] = useState(todayNote);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const handleSaveNote = () => {
    setNote(noteText);
  };
  
  const logged = isLoggedToday();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>MoodMinder</Text>
            <Text style={styles.subtitle}>How are you feeling today?</Text>
            {currentStreak > 0 && (
              <View style={styles.streakBadge}>
                <Text style={styles.streakText}>
                  {icons.fire} {currentStreak} day streak
                </Text>
              </View>
            )}
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Mood Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Your Mood</Text>
            <View style={styles.moodGrid}>
              {Object.entries(MOODS).map(([key, mood]) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.moodCard,
                    todayMood === key && { backgroundColor: mood.color + '20', borderColor: mood.color },
                  ]}
                  onPress={() => setMood(key)}
                >
                  <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  <Text style={[styles.moodLabel, { color: todayMood === key ? mood.color : colors.textPrimary }]}>
                    {mood.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* Emotions */}
          {logged && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>What emotions are you feeling?</Text>
              <View style={styles.emotionGrid}>
                {EMOTIONS.map((emotion) => (
                  <TouchableOpacity
                    key={emotion.id}
                    style={[
                      styles.emotionChip,
                      todayEmotions.includes(emotion.id) && styles.emotionChipSelected,
                    ]}
                    onPress={() => toggleEmotion(emotion.id)}
                  >
                    <Text style={styles.emotionEmoji}>{emotion.emoji}</Text>
                    <Text style={[
                      styles.emotionLabel,
                      todayEmotions.includes(emotion.id) && styles.emotionLabelSelected,
                    ]}>
                      {emotion.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
          
          {/* Activities */}
          {logged && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>What have you done today?</Text>
              <View style={styles.activityGrid}>
                {ACTIVITIES.map((activity) => (
                  <TouchableOpacity
                    key={activity.id}
                    style={[
                      styles.activityChip,
                      todayActivities.includes(activity.id) && styles.activityChipSelected,
                    ]}
                    onPress={() => toggleActivity(activity.id)}
                  >
                    <Text style={styles.activityEmoji}>{activity.emoji}</Text>
                    <Text style={[
                      styles.activityLabel,
                      todayActivities.includes(activity.id) && styles.activityLabelSelected,
                    ]}>
                      {activity.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
          
          {/* Note */}
          {logged && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Add a note (optional)</Text>
              <View style={styles.noteCard}>
                <TextInput
                  style={styles.noteInput}
                  multiline
                  numberOfLines={3}
                  placeholder="How was your day? What's on your mind?"
                  value={noteText}
                  onChangeText={setNoteText}
                  onBlur={handleSaveNote}
                />
              </View>
            </View>
          )}
          
          {/* Daily Quote */}
          <View style={styles.quoteSection}>
            <View style={styles.quoteCard}>
              <Text style={styles.quoteIcon}>{icons.sparkles}</Text>
              <Text style={styles.quoteText}>
                "Every day is a fresh start. Be kind to yourself."
              </Text>
              <Text style={styles.quoteAuthor}>
                — MoodMinder
              </Text>
            </View>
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
  streakBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
  },
  streakText: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    marginTop: -20,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  moodCard: {
    flex: 1,
    minWidth: '18%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    ...layout.shadow,
  },
  moodEmoji: {
    fontSize: 32,
  },
  moodLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  emotionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  emotionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emotionChipSelected: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  emotionEmoji: {
    fontSize: 18,
  },
  emotionLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  emotionLabelSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  activityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  activityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activityChipSelected: {
    backgroundColor: colors.secondaryLight,
    borderColor: colors.secondary,
  },
  activityEmoji: {
    fontSize: 18,
  },
  activityLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  activityLabelSelected: {
    color: colors.secondary,
    fontWeight: '600',
  },
  noteCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    ...layout.shadow,
  },
  noteInput: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  quoteSection: {
    marginTop: spacing.lg,
  },
  quoteCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    alignItems: 'center',
    ...layout.shadow,
  },
  quoteIcon: {
    fontSize: 32,
    marginBottom: spacing.md,
  },
  quoteText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.primaryDark,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  quoteAuthor: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
});

export default HomeScreen;
