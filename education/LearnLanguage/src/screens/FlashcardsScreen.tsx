import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, StatusBar, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, dimensions } from '../constants/theme';
import { icons } from '../constants/icons';
import useLearnLanguageStore from '../store/learnLanguageStore';

const FlashcardsScreen = () => {
  const { cards, addCard, deleteCard, reviewCard, getDueCards, settings } = useLearnLanguageStore();
  const [word, setWord] = useState('');
  const [translation, setTranslation] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  
  const dueCards = getDueCards();
  const currentCard = dueCards[currentIndex];

  const handleAddCard = () => {
    if (!word.trim() || !translation.trim()) {
      Alert.alert('Error', 'Please fill in both word and translation');
      return;
    }
    addCard({
      word: word.trim(),
      translation: translation.trim(),
      language: settings.targetLanguage,
      example: '',
    });
    setWord('');
    setTranslation('');
    Alert.alert('Success', 'Card added');
  };

  const handleReview = (correct: boolean) => {
    if (!currentCard) return;
    reviewCard(currentCard.id, correct);
    setShowAnswer(false);
    if (currentIndex < dueCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      Alert.alert('Complete', 'All due cards reviewed!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView>
        <LinearGradient colors={[colors.primary, colors.primaryLight, colors.secondary]} style={styles.header}>
          <Text style={styles.headerTitle}>Flashcards</Text>
          <Text style={styles.headerSubtitle}>Practice with spaced repetition</Text>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.formCard}>
            <Text style={styles.formLabel}>Word</Text>
            <TextInput style={styles.input} placeholder="e.g., Hola" placeholderTextColor={colors.textTertiary} value={word} onChangeText={setWord} />
            <Text style={styles.formLabel}>Translation</Text>
            <TextInput style={styles.input} placeholder="e.g., Hello" placeholderTextColor={colors.textTertiary} value={translation} onChangeText={setTranslation} />
            <TouchableOpacity style={styles.addButton} onPress={handleAddCard}>
              <LinearGradient colors={[colors.primary, colors.primaryLight]} style={styles.addGradient}>
                <Text style={styles.addText}>{icons.add} Add Card</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Due for Review ({dueCards.length})</Text>
          
          {dueCards.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>{icons.flashcards}</Text>
              <Text style={styles.emptyText}>No cards due for review</Text>
            </View>
          ) : (
            <View style={styles.card}>
              <Text style={styles.cardWord}>{currentCard?.word}</Text>
              {showAnswer && (
                <Text style={styles.cardTranslation}>{currentCard?.translation}</Text>
              )}
              <Text style={styles.cardStatus}>
                Level: {currentCard?.level} | Reviews: {currentCard?.reviewCount}
              </Text>
              {!showAnswer ? (
                <TouchableOpacity style={styles.showButton} onPress={() => setShowAnswer(true)}>
                  <LinearGradient colors={[colors.secondary, colors.secondaryLight]} style={styles.showGradient}>
                    <Text style={styles.showText}>{icons.play} Show Answer</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ) : (
                <View style={styles.reviewButtons}>
                  <TouchableOpacity style={styles.reviewButton} onPress={() => handleReview(false)}>
                    <LinearGradient colors={[colors.danger, '#EF4444']} style={styles.reviewGradient}>
                      <Text style={styles.reviewText}>{icons.error} Incorrect</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.reviewButton} onPress={() => handleReview(true)}>
                    <LinearGradient colors={[colors.success, '#10B981']} style={styles.reviewGradient}>
                      <Text style={styles.reviewText}>{icons.success} Correct</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}

          <Text style={styles.sectionTitle}>All Cards ({cards.length})</Text>
          {cards.slice(0, 5).map((card) => (
            <View key={card.id} style={styles.cardItem}>
              <Text style={styles.cardItemWord}>{card.word}</Text>
              <Text style={styles.cardItemTranslation}>{card.translation}</Text>
              <Text style={[styles.cardItemStatus, { color: card.status === 'mastered' ? colors.mastered : card.status === 'learning' ? colors.learning : colors.new }]}>
                {card.status.toUpperCase()}
              </Text>
              <TouchableOpacity onPress={() => deleteCard(card.id)}>
                <Text style={styles.delete}>{icons.delete}</Text>
              </TouchableOpacity>
            </View>
          ))}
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
  card: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.xl, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  cardWord: { fontSize: fontSize.xxxl, fontWeight: 'bold', color: colors.textPrimary },
  cardTranslation: { fontSize: fontSize.xl, color: colors.textSecondary, marginTop: spacing.md },
  cardStatus: { fontSize: fontSize.sm, color: colors.textTertiary, marginTop: spacing.md },
  showButton: { marginTop: spacing.lg },
  showGradient: { borderRadius: dimensions.borderRadiusLarge, padding: spacing.lg, alignItems: 'center' },
  showText: { fontSize: fontSize.base, fontWeight: '600', color: colors.textOnPrimary },
  reviewButtons: { flexDirection: 'row', marginTop: spacing.lg, gap: spacing.md },
  reviewButton: { flex: 1 },
  reviewGradient: { borderRadius: dimensions.borderRadiusLarge, padding: spacing.lg, alignItems: 'center' },
  reviewText: { fontSize: fontSize.base, fontWeight: '600', color: colors.textOnPrimary },
  cardItem: { backgroundColor: colors.card, borderRadius: dimensions.borderRadiusXL, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  cardItemWord: { fontSize: fontSize.lg, fontWeight: 'bold', color: colors.textPrimary },
  cardItemTranslation: { fontSize: fontSize.base, color: colors.textSecondary },
  cardItemStatus: { fontSize: fontSize.sm, fontWeight: '600', marginTop: spacing.sm },
  delete: { fontSize: fontSize.sm, color: colors.danger, marginTop: spacing.sm },
});

export default FlashcardsScreen;
