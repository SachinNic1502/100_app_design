import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMoodStore, MOODS } from '../store/moodStore';
import TextIcon from '../components/TextIcon';

const JournalScreen = () => {
  const { moodHistory, getMoodForDate } = useMoodStore();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  // Get last 30 days
  const getLast30Days = () => {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date);
    }
    return days;
  };
  
  const last30Days = getLast30Days();
  
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  
  const getDayName = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };
  
  const isToday = (date) => {
    return date.toDateString() === new Date().toDateString();
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Journal</Text>
            <Text style={styles.subtitle}>Your mood history</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Calendar Grid */}
          <View style={styles.calendarSection}>
            <Text style={styles.sectionTitle}>Last 30 Days</Text>
            <View style={styles.calendarGrid}>
              {last30Days.map((date, index) => {
                const moodEntry = getMoodForDate(date);
                const mood = moodEntry ? MOODS[moodEntry.mood] : null;
                
                return (
                  <View key={index} style={styles.calendarDay}>
                    <Text style={[styles.dayName, isToday(date) && styles.dayNameToday]}>
                      {getDayName(date)}
                    </Text>
                    <View style={[
                      styles.dayCell,
                      mood && { backgroundColor: mood.color + '30', borderColor: mood.color },
                      isToday(date) && styles.dayCellToday,
                    ]}>
                      <Text style={styles.dayNumber}>{date.getDate()}</Text>
                      {mood && <Text style={styles.dayEmoji}>{mood.emoji}</Text>}
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
          
          {/* Mood History List */}
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Recent Entries</Text>
            {moodHistory.length === 0 ? (
              <View style={styles.emptyCard}>
                <TextIcon name={icons.info} size={32} color={colors.textMuted} />
                <Text style={styles.emptyText}>No entries yet. Start by logging your mood today!</Text>
              </View>
            ) : (
              moodHistory.slice().reverse().map((entry) => {
                const mood = MOODS[entry.mood];
                const date = new Date(entry.timestamp);
                
                return (
                  <View key={entry.timestamp} style={styles.entryCard}>
                    <View style={styles.entryHeader}>
                      <View style={[styles.moodIndicator, { backgroundColor: mood.color }]}>
                        <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                      </View>
                      <View style={styles.entryInfo}>
                        <Text style={styles.entryDate}>
                          {date.toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </Text>
                        <Text style={[styles.entryMood, { color: mood.color }]}>
                          {mood.label}
                        </Text>
                      </View>
                    </View>
                    
                    {entry.emotions.length > 0 && (
                      <View style={styles.entryEmotions}>
                        {entry.emotions.map((emotionId) => (
                          <View key={emotionId} style={styles.emotionTag}>
                            <Text style={styles.emotionTagText}>{emotionId}</Text>
                          </View>
                        ))}
                      </View>
                    )}
                    
                    {entry.note && (
                      <Text style={styles.entryNote}>{entry.note}</Text>
                    )}
                    
                    {entry.activities.length > 0 && (
                      <View style={styles.entryActivities}>
                        {entry.activities.map((activityId) => (
                          <Text key={activityId} style={styles.activityIcon}>
                            {activityId === 'exercise' ? icons.exercise :
                             activityId === 'sleep' ? icons.sleep :
                             activityId === 'work' ? icons.work :
                             activityId === 'social' ? icons.social :
                             activityId === 'hobby' ? icons.hobby :
                             activityId === 'nature' ? icons.nature :
                             activityId === 'music' ? icons.music :
                             activityId === 'reading' ? icons.reading :
                             activityId === 'meditation' ? icons.meditation : '•'}
                          </Text>
                        ))}
                      </View>
                    )}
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
  calendarSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    ...layout.shadow,
  },
  calendarDay: {
    width: '14.28%',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  dayName: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginBottom: spacing.xs,
  },
  dayNameToday: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  dayCell: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  dayCellToday: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  dayNumber: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  dayEmoji: {
    fontSize: 14,
    position: 'absolute',
    bottom: -2,
  },
  historySection: {
    marginBottom: spacing.xl,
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
    textAlign: 'center',
    marginTop: spacing.md,
  },
  entryCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  entryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  moodIndicator: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  moodEmoji: {
    fontSize: 24,
  },
  entryInfo: {
    flex: 1,
  },
  entryDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  entryMood: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
  },
  entryEmotions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  emotionTag: {
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  emotionTagText: {
    fontSize: fontSize.xs,
    color: colors.primary,
    textTransform: 'capitalize',
  },
  entryNote: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  entryActivities: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  activityIcon: {
    fontSize: 16,
  },
});

export default JournalScreen;
