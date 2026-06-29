import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMeditationStore } from '../store/meditationStore';
import TextIcon from '../components/TextIcon';

const SessionDetailScreen = ({ route, navigation }) => {
  const { sessionId, meditationId } = route.params || {};
  const { sessions } = useMeditationStore();

  const session = sessionId ? sessions.find(s => s.id === sessionId) : null;

  const meditationData = {
    1: { title: 'Morning Mindfulness', duration: 300, category: 'mindfulness', description: 'Start your day with clarity and intention.', difficulty: 'Beginner', color: colors.primary },
    2: { title: 'Deep Sleep Journey', duration: 900, category: 'sleep', description: 'Drift into peaceful, restorative sleep.', difficulty: 'Beginner', color: colors.hydration },
    3: { title: 'Focus Enhancement', duration: 600, category: 'focus', description: 'Improve concentration and mental clarity.', difficulty: 'Intermediate', color: colors.warning },
    4: { title: 'Anxiety Relief', duration: 450, category: 'anxiety', description: 'Calm your mind and release tension.', difficulty: 'Beginner', color: colors.heartRate },
    5: { title: 'Gratitude Practice', duration: 300, category: 'gratitude', description: 'Cultivate appreciation and positivity.', difficulty: 'Beginner', color: colors.success },
    6: { title: 'Body Scan Meditation', duration: 600, category: 'mindfulness', description: 'Progressive relaxation for the entire body.', difficulty: 'Intermediate', color: colors.primary },
  };

  const meditation = meditationId ? meditationData[meditationId] : null;
  const data = session || meditation;

  const formatDuration = (seconds) => `${Math.floor(seconds / 60)} min`;

  const getCategoryIcon = (category) => {
    const iconMap = { mindfulness: icons.mindfulness, sleep: icons.sleep, focus: icons.focus, anxiety: icons.anxiety, gratitude: icons.gratitude };
    return iconMap[category] || icons.mindfulness;
  };

  const getCategoryColor = (category) => {
    const colorMap = { mindfulness: colors.primary, sleep: colors.hydration, focus: colors.warning, anxiety: colors.heartRate, gratitude: colors.success };
    return colorMap[category] || colors.primary;
  };

  if (!data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <TextIcon name={icons.sessions} size={64} color={colors.textSecondary} />
          <Text style={styles.emptyTitle}>No Session Found</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const categoryColor = getCategoryColor(data.category);
  const isSession = !!session;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[categoryColor, `${categoryColor}DD`]} style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <TextIcon name={icons.chevronLeft} size={24} color={colors.surface} />
          </TouchableOpacity>
          <View style={styles.iconContainer}>
            <TextIcon name={getCategoryIcon(data.category)} size={48} color={colors.surface} />
          </View>
          <Text style={styles.category}>{data.category}</Text>
          <Text style={styles.title}>{data.title}</Text>
          <View style={styles.durationBadge}>
            <TextIcon name={icons.timer} size={14} color={colors.surface} />
            <Text style={styles.durationText}>{formatDuration(data.duration)}</Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {isSession && (
            <View style={styles.card}>
              <View style={styles.infoRow}>
                <TextIcon name={icons.calendar} size={20} color={colors.primary} />
                <View style={styles.infoText}>
                  <Text style={styles.infoLabel}>Completed</Text>
                  <Text style={styles.infoValue}>{new Date(session.date).toLocaleDateString()}</Text>
                </View>
              </View>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>{data.description}</Text>
          </View>

          {meditation?.difficulty && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Difficulty</Text>
              <View style={[styles.badge, { backgroundColor: `${categoryColor}20` }]}>
                <Text style={[styles.badgeText, { color: categoryColor }]}>{meditation.difficulty}</Text>
              </View>
            </View>
          )}

          {!isSession && (
            <TouchableOpacity style={[styles.startBtn, { backgroundColor: categoryColor }]} onPress={() => navigation.navigate('Home')}>
              <TextIcon name={icons.play} size={20} color={colors.surface} />
              <Text style={styles.startBtnText}>Start Meditation</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  header: { paddingTop: 60, paddingBottom: 40, paddingHorizontal: spacing.lg, alignItems: 'center' },
  backBtn: { position: 'absolute', left: spacing.lg, top: 60, padding: spacing.sm, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: dimensions.borderRadius },
  iconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: spacing.md },
  category: { fontSize: fontSize.sm, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', marginBottom: spacing.xs },
  title: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.surface, textAlign: 'center' },
  durationBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: dimensions.borderRadius, marginTop: spacing.md, gap: spacing.xs },
  durationText: { fontSize: fontSize.base, color: colors.surface, fontWeight: '600' },
  content: { padding: spacing.lg },
  card: { backgroundColor: colors.background, borderRadius: dimensions.borderRadius, padding: spacing.lg, marginBottom: spacing.lg, ...layout.shadow },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoText: { marginLeft: spacing.md },
  infoLabel: { fontSize: fontSize.sm, color: colors.textSecondary },
  infoValue: { fontSize: fontSize.base, color: colors.textPrimary, fontWeight: '600', marginTop: spacing.xs },
  section: { marginBottom: spacing.xl },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary, marginBottom: spacing.md },
  description: { fontSize: fontSize.base, color: colors.textSecondary, lineHeight: 24 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: dimensions.borderRadius },
  badgeText: { fontSize: fontSize.sm, fontWeight: '600' },
  startBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: spacing.lg, borderRadius: dimensions.borderRadius, gap: spacing.sm, marginTop: spacing.lg, ...layout.shadowLarge },
  startBtnText: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.surface },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xxl },
  emptyTitle: { fontSize: fontSize.xxl, fontWeight: 'bold', color: colors.textPrimary, marginTop: spacing.lg },
  backButton: { paddingHorizontal: spacing.xl, paddingVertical: spacing.md, backgroundColor: colors.primary, borderRadius: dimensions.borderRadius, marginTop: spacing.xl },
  backButtonText: { fontSize: fontSize.base, fontWeight: 'bold', color: colors.surface },
});

export default SessionDetailScreen;
