import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useInvestStore from '../store/investStore';

const QuizScreen = ({ navigation }: any) => {
  const { quizzes, courses, completeQuiz } = useInvestStore();
  const [selectedQuiz, setSelectedQuiz] = useState<any>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const availableQuizzes = quizzes.filter(q => !q.isCompleted);
  const completedQuizzes = quizzes.filter(q => q.isCompleted);

  const handleQuizSelect = (quiz: any) => {
    setSelectedQuiz(quiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < selectedQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Calculate score
      const correctAnswers = selectedQuiz.questions.reduce((count: number, q: any, index: number) => {
        return count + (selectedQuiz.questions[index].correctAnswer === selectedAnswer ? 1 : 0);
      }, 0);
      const score = Math.round((correctAnswers / selectedQuiz.questions.length) * 100);
      
      completeQuiz(selectedQuiz.id, score);
      setSelectedQuiz(null);
    }
  };

  const handleBack = () => {
    setSelectedQuiz(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient 
          colors={[colors.primary, colors.accent, colors.primaryDark]} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
            <Text style={styles.headerTitle}>Quizzes</Text>
            <Text style={styles.headerSubtitle}>Test your knowledge</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {!selectedQuiz ? (
            <>
              {/* Available Quizzes */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Available Quizzes</Text>
                {availableQuizzes.length === 0 ? (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyIcon}>{icons.quiz}</Text>
                    <Text style={styles.emptyText}>No quizzes available</Text>
                    <Text style={styles.emptySubtext}>Complete lessons to unlock quizzes</Text>
                  </View>
                ) : (
                  availableQuizzes.map((quiz) => {
                    const course = courses.find(c => c.id === quiz.courseId);
                    return (
                      <TouchableOpacity
                        key={quiz.id}
                        style={styles.quizCard}
                        onPress={() => handleQuizSelect(quiz)}
                      >
                        <View style={styles.quizHeader}>
                          <View style={styles.quizIcon}>
                            <Text style={styles.quizIconText}>{icons.quiz}</Text>
                          </View>
                          <Text style={styles.quizArrow}>{icons.forward}</Text>
                        </View>
                        <Text style={styles.quizTitle}>{quiz.title}</Text>
                        <View style={styles.quizMeta}>
                          <View style={styles.quizMetaItem}>
                            <Text style={styles.quizMetaIcon}>{icons.book}</Text>
                            <Text style={styles.quizMetaText}>{course?.title || 'Unknown Course'}</Text>
                          </View>
                          <View style={styles.quizMetaItem}>
                            <Text style={styles.quizMetaIcon}>{icons.check}</Text>
                            <Text style={styles.quizMetaText}>{quiz.questions.length} questions</Text>
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  })
                )}
              </View>

              {/* Completed Quizzes */}
              {completedQuizzes.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Completed Quizzes</Text>
                  {completedQuizzes.map((quiz) => (
                    <View key={quiz.id} style={[styles.quizCard, styles.quizCardDisabled]}>
                      <View style={styles.quizHeader}>
                        <View style={[styles.quizIcon, styles.quizIconCompleted]}>
                          <Text style={styles.quizIconText}>{icons.check}</Text>
                        </View>
                      </View>
                      <Text style={styles.quizTitle}>{quiz.title}</Text>
                      <View style={styles.quizMeta}>
                        <View style={styles.quizMetaItem}>
                          <Text style={styles.quizMetaIcon}>{icons.star}</Text>
                          <Text style={styles.quizMetaText}>Score: {quiz.userScore}%</Text>
                        </View>
                        <View style={[styles.scoreBadge, { backgroundColor: colors.learning + '20' }]}>
                          <Text style={[styles.scoreBadgeText, { color: colors.learning }]}>Completed</Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </>
          ) : (
            <>
              {/* Active Quiz */}
              <View style={styles.quizContainer}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                  <Text style={styles.backIcon}>{icons.back}</Text>
                  <Text style={styles.backText}>Back</Text>
                </TouchableOpacity>

                <View style={styles.quizProgressHeader}>
                  <Text style={styles.quizProgress}>
                    Question {currentQuestionIndex + 1} of {selectedQuiz.questions.length}
                  </Text>
                </View>

                <View style={styles.questionCard}>
                  <View style={styles.questionNumber}>
                    <Text style={styles.questionNumberText}>Q{currentQuestionIndex + 1}</Text>
                  </View>
                  <Text style={styles.questionText}>
                    {selectedQuiz.questions[currentQuestionIndex].question}
                  </Text>
                </View>

                <View style={styles.optionsContainer}>
                  {selectedQuiz.questions[currentQuestionIndex].options.map((option: string, index: number) => {
                    const isCorrect = index === selectedQuiz.questions[currentQuestionIndex].correctAnswer;
                    const isSelected = selectedAnswer === index;

                    let optionStyle = styles.optionButton;
                    if (showResult) {
                      if (isCorrect) {
                        optionStyle = styles.optionButtonCorrect;
                      } else if (isSelected && !isCorrect) {
                        optionStyle = styles.optionButtonIncorrect;
                      }
                    } else if (isSelected) {
                      optionStyle = styles.optionButtonSelected;
                    }

                    return (
                      <TouchableOpacity
                        key={index}
                        style={optionStyle}
                        onPress={() => handleAnswerSelect(index)}
                        disabled={showResult}
                      >
                        <Text style={[
                          styles.optionText,
                          (showResult && isCorrect) && styles.optionTextCorrect,
                          (showResult && isSelected && !isCorrect) && styles.optionTextIncorrect
                        ]}>
                          {option}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {showResult && (
                  <View style={styles.explanationCard}>
                    <Text style={styles.explanationTitle}>Explanation</Text>
                    <Text style={styles.explanationText}>
                      {selectedQuiz.questions[currentQuestionIndex].explanation}
                    </Text>
                  </View>
                )}

                {showResult && (
                  <TouchableOpacity
                    style={styles.nextButton}
                    onPress={handleNextQuestion}
                  >
                    <Text style={styles.nextButtonText}>
                      {currentQuestionIndex < selectedQuiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </>
          )}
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
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.7)',
  },
  content: {
    padding: spacing.lg,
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
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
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
  },
  quizCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  quizCardDisabled: {
    opacity: 0.7,
  },
  quizHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  quizIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizIconCompleted: {
    backgroundColor: colors.learning + '20',
  },
  quizIconText: {
    fontSize: 28,
  },
  quizArrow: {
    fontSize: 20,
    color: colors.textSecondary,
  },
  quizTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  quizMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quizMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  quizMetaIcon: {
    fontSize: 14,
    marginRight: spacing.xs,
  },
  quizMetaText: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  scoreBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  scoreBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  quizContainer: {
    padding: spacing.lg,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  backIcon: {
    fontSize: 20,
    marginRight: spacing.sm,
  },
  backText: {
    fontSize: fontSize.base,
    color: colors.primary,
  },
  quizProgressHeader: {
    marginBottom: spacing.lg,
  },
  quizProgress: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  questionCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadow,
  },
  questionNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  questionNumberText: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.primary,
  },
  questionText: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    lineHeight: 24,
  },
  optionsContainer: {
    marginBottom: spacing.lg,
  },
  optionButton: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.border,
  },
  optionButtonSelected: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  optionButtonCorrect: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.learning,
  },
  optionButtonIncorrect: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.error,
  },
  optionText: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  optionTextCorrect: {
    color: colors.learning,
    fontWeight: '600',
  },
  optionTextIncorrect: {
    color: colors.error,
  },
  explanationCard: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...layout.shadowLight,
  },
  explanationTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  explanationText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  nextButton: {
    backgroundColor: colors.primary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  nextButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});

export default QuizScreen;
