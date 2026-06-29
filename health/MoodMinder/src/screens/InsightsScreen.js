import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMoodStore } from '../store/moodStore';
import TextIcon from '../components/TextIcon';

const TIPS = [
  {
    id: 1,
    category: 'Daily Practice',
    icon: icons.meditation,
    color: colors.calm,
    tips: [
      'Take 3 deep breaths when you wake up',
      'Practice gratitude - list 3 things you\'re thankful for',
      'Spend 5 minutes in silence without your phone',
      'Do a body scan to release tension',
    ],
  },
  {
    id: 2,
    category: 'Stress Relief',
    icon: icons.calm,
    color: colors.peaceful,
    tips: [
      'Try the 4-7-8 breathing technique',
      'Take a 10-minute walk outside',
      'Listen to calming music or nature sounds',
      'Write down your worries and let them go',
    ],
  },
  {
    id: 3,
    category: 'Sleep Better',
    icon: icons.sleep,
    color: colors.moon,
    tips: [
      'Avoid screens 1 hour before bedtime',
      'Create a relaxing bedtime routine',
      'Keep your bedroom cool and dark',
      'Try progressive muscle relaxation',
    ],
  },
  {
    id: 4,
    category: 'Social Connection',
    icon: icons.social,
    color: colors.loved,
    tips: [
      'Call or text a friend you haven\'t spoken to',
      'Share your feelings with someone you trust',
      'Practice active listening in conversations',
      'Join a group activity or class',
    ],
  },
  {
    id: 5,
    category: 'Physical Health',
    icon: icons.exercise,
    color: colors.happy,
    tips: [
      'Move your body for at least 20 minutes daily',
      'Stay hydrated - drink water throughout the day',
      'Eat a balanced meal with colorful vegetables',
      'Get sunlight exposure in the morning',
    ],
  },
  {
    id: 6,
    category: 'Mindfulness',
    icon: icons.brain,
    color: colors.primary,
    tips: [
      'Practice being present in the moment',
      'Notice 5 things you can see, hear, and feel',
      'Accept your emotions without judgment',
      'Focus on what you can control',
    ],
  },
];

const CRISIS_RESOURCES = [
  { name: 'Crisis Text Line', contact: 'Text HOME to 741741' },
  { name: 'National Suicide Prevention', contact: '988' },
  { name: 'Emergency Services', contact: '911' },
];

const InsightsScreen = () => {
  const { reminderEnabled, reminderTime, toggleReminder, setReminderTime } = useMoodStore();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Insights</Text>
            <Text style={styles.subtitle}>Tips for better mental health</Text>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Reminder Setting */}
          <View style={styles.reminderCard}>
            <View style={styles.reminderHeader}>
              <TextIcon name={icons.bell} size={28} color={colors.primary} />
              <View style={styles.reminderInfo}>
                <Text style={styles.reminderTitle}>Daily Reminder</Text>
                <Text style={styles.reminderTime}>{reminderTime}</Text>
              </View>
              <Switch
                value={reminderEnabled}
                onValueChange={toggleReminder}
                trackColor={{ false: colors.border, true: colors.primaryLight }}
                thumbColor={reminderEnabled ? colors.primary : colors.textMuted}
              />
            </View>
            <Text style={styles.reminderDesc}>
              Get reminded to log your mood daily and build a healthy habit.
            </Text>
          </View>
          
          {/* Tips Categories */}
          <Text style={styles.sectionTitle}>Wellness Tips</Text>
          {TIPS.map((category) => (
            <View key={category.id} style={styles.tipCategory}>
              <View style={styles.categoryHeader}>
                <Text style={[styles.categoryIcon, { color: category.color }]}>
                  {category.icon}
                </Text>
                <Text style={styles.categoryTitle}>{category.category}</Text>
              </View>
              <View style={styles.tipsList}>
                {category.tips.map((tip, index) => (
                  <View key={index} style={styles.tipItem}>
                    <Text style={styles.tipBullet} style={{ color: category.color }}>•</Text>
                    <Text style={styles.tipText}>{tip}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
          
          {/* Crisis Resources */}
          <View style={styles.crisisSection}>
            <View style={styles.crisisHeader}>
              <TextIcon name={icons.support} size={24} color={colors.error} />
              <Text style={styles.crisisTitle}>Need Help?</Text>
            </View>
            <Text style={styles.crisisText}>
              If you're in crisis or having thoughts of self-harm, please reach out for support.
            </Text>
            {CRISIS_RESOURCES.map((resource, index) => (
              <View key={index} style={styles.resourceItem}>
                <Text style={styles.resourceName}>{resource.name}</Text>
                <Text style={styles.resourceContact}>{resource.contact}</Text>
              </View>
            ))}
          </View>
          
          {/* App Info */}
          <View style={styles.infoSection}>
            <Text style={styles.infoText}>
              MoodMinder is here to support your mental health journey. 
              Remember, seeking help is a sign of strength.
            </Text>
            <Text style={styles.versionText}>Version 1.0.0</Text>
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
  reminderCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...layout.shadow,
  },
  reminderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  reminderInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  reminderTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  reminderTime: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  reminderDesc: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  tipCategory: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  tipsList: {
    gap: spacing.sm,
  },
  tipItem: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tipBullet: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
  },
  tipText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  crisisSection: {
    backgroundColor: colors.error + '10',
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginTop: spacing.xl,
    borderWidth: 1,
    borderColor: colors.error + '30',
  },
  crisisHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  crisisTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.error,
  },
  crisisText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  resourceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  resourceName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  resourceContact: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.error,
  },
  infoSection: {
    marginTop: spacing.xl,
    padding: spacing.lg,
    alignItems: 'center',
  },
  infoText: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  versionText: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
});

export default InsightsScreen;
