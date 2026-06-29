import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import useLearnLanguageStore from '../store/learnLanguageStore';

const LessonsScreen = () => {
  const { lessons, cards, addLesson, deleteLesson, completeLesson, settings } = useLearnLanguageStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAddLesson = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in both title and description');
      return;
    }
    addLesson({
      title: title.trim(),
      language: settings.targetLanguage,
      description: description.trim(),
      cards: [],
      order: lessons.length + 1,
    });
    setTitle('');
    setDescription('');
    Alert.alert('Success', 'Lesson added');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryLight, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>Lessons</Text>
          <Text style={styles.headerSubtitle}>Structured learning paths</Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.formCard}>
            <Text style={styles.formLabel}>Lesson Title</Text>
            <TextInput style={styles.input} placeholder="e.g., Basic Greetings" placeholderTextColor={colors.textTertiary} value={title} onChangeText={setTitle} />
            <Text style={styles.formLabel}>Description</Text>
            <TextInput style={styles.input} placeholder="e.g., Learn common greetings" placeholderTextColor={colors.textTertiary} value={description} onChangeText={setDescription} multiline />
            <TouchableOpacity style={styles.addButton} onPress={handleAddLesson}>
              <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.addGradient}>
                <Text style={styles.addText}>{icons.add} Add Lesson</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Your Lessons</Text>
          {lessons.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>{icons.lessons}</Text>
              <Text style={styles.emptyText}>No lessons created</Text>
            </View>
          ) : (
            lessons.map((lesson) => (
              <View key={lesson.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{lesson.title}</Text>
                  {lesson.completed ? (
                    <Text style={styles.completedIcon}>{icons.success}</Text>
                  ) : (
                    <TouchableOpacity onPress={() => completeLesson(lesson.id)}>
                      <Text style={styles.completeButton}>{icons.checkmark} Complete</Text>
                    </TouchableOpacity>
                  )}
                </View>
                <Text style={styles.cardDescription}>{lesson.description}</Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.cardLanguage}>{lesson.language}</Text>
                  <Text style={styles.cardProgress}>{lesson.progress}% complete</Text>
                </View>
                <TouchableOpacity onPress={() => deleteLesson(lesson.id)}>
                  <Text style={styles.delete}>{icons.delete} Delete</Text>
                </TouchableOpacity>
              </View>
            ))
          )}

          <Text style={styles.sectionTitle}>Available Cards ({cards.length})</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Total Vocabulary</Text>
            <Text style={styles.infoValue}>{cards.length} cards</Text>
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
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary },
  completedIcon: { fontSize: 24, color: colors.success },
  completeButton: { fontSize: fontSize.sm, color: colors.primary, fontWeight: '600' },
  cardDescription: { fontSize: fontSize.base, color: colors.textSecondary },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md },
  cardLanguage: { fontSize: fontSize.sm, color: colors.textTertiary },
  cardProgress: { fontSize: fontSize.sm, color: colors.primary, fontWeight: '600' },
  delete: { fontSize: fontSize.sm, color: colors.danger, marginTop: spacing.sm },
  infoCard: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoTitle: { fontSize: fontSize.base, color: colors.textSecondary },
  infoValue: { fontSize: fontSize.base, fontWeight: '600', color: colors.textPrimary },
});

export default LessonsScreen;
