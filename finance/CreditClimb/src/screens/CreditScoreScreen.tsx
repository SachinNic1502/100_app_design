import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useCreditClimbStore, CreditFactor } from '../store/creditClimbStore';

const CreditScoreScreen = () => {
  const { currentScore, addCreditScore, getScoreRange } = useCreditClimbStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [scoreInput, setScoreInput] = useState('');

  const handleAddScore = () => {
    const score = parseInt(scoreInput);
    if (isNaN(score) || score < 300 || score > 850) {
      Alert.alert('Error', 'Please enter a valid credit score (300-850)');
      return;
    }

    const factors: CreditFactor[] = [
      {
        id: '1',
        name: 'Payment History',
        impact: 'high',
        value: 85,
        description: 'Consistently making on-time payments',
      },
      {
        id: '2',
        name: 'Credit Utilization',
        impact: 'high',
        value: 30,
        description: 'Amount of credit used vs available',
      },
      {
        id: '3',
        name: 'Credit History',
        impact: 'medium',
        value: 60,
        description: 'Length of your credit history',
      },
      {
        id: '4',
        name: 'Credit Mix',
        impact: 'low',
        value: 75,
        description: 'Variety of credit types',
      },
      {
        id: '5',
        name: 'New Credit',
        impact: 'low',
        value: 90,
        description: 'Recent credit inquiries',
      },
    ];

    addCreditScore({
      score,
      date: new Date().toISOString(),
      factors,
    });

    setScoreInput('');
    setShowAddModal(false);
  };

  const getScoreColor = (range: string) => {
    switch (range) {
      case 'excellent':
        return colors.excellent;
      case 'good':
        return colors.good;
      case 'fair':
        return colors.fair;
      case 'poor':
        return colors.poor;
      default:
        return colors.textSecondary;
    }
  };

  const getScoreRangeLabel = (range: string) => {
    switch (range) {
      case 'excellent':
        return 'Excellent (780-850)';
      case 'good':
        return 'Good (670-779)';
      case 'fair':
        return 'Fair (580-669)';
      case 'poor':
        return 'Poor (300-579)';
      default:
        return 'Unknown';
    }
  };

  const scoreRange = currentScore ? getScoreRange(currentScore.score) : 'poor';
  const scoreColor = getScoreColor(scoreRange);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with gradient */}
        <LinearGradient 
          colors={[colors.primary, colors.primaryDark, colors.secondary]} 
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Credit Score</Text>
            <Text style={styles.headerSubtitle}>Track and improve your credit</Text>
          </View>

          {currentScore ? (
            <View style={styles.scoreContainer}>
              <LinearGradient 
                colors={[colors.card + '60', colors.card + '30']}
                style={styles.scoreCircle}
              >
                <Text style={styles.scoreValue}>{currentScore.score}</Text>
                <Text style={[styles.scoreRange, { color: scoreColor }]}>
                  {scoreRange.charAt(0).toUpperCase() + scoreRange.slice(1)}
                </Text>
              </LinearGradient>
              <View style={styles.scoreMeta}>
                <Text style={styles.scoreDate}>
                  Updated: {new Date(currentScore.date).toLocaleDateString()}
                </Text>
                <View style={styles.scoreBadge}>
                  <Text style={styles.scoreBadgeText}>{getScoreRangeLabel(scoreRange)}</Text>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.emptyScoreContainer}>
              <View style={styles.emptyScoreIconContainer}>
                <Text style={styles.emptyScoreIcon}>{icons.credit}</Text>
              </View>
              <Text style={styles.emptyScoreTitle}>No Score Yet</Text>
              <Text style={styles.emptyScoreSubtitle}>Add your first credit score</Text>
              <TouchableOpacity 
                style={styles.emptyScoreButton}
                onPress={() => setShowAddModal(true)}
              >
                <LinearGradient colors={[colors.secondary, colors.secondaryDark]} style={styles.emptyScoreButtonGradient}>
                  <Text style={styles.emptyScoreButtonText}>
                    Add Score
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
        </LinearGradient>

        {/* Score Factors */}
        {currentScore && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Score Factors</Text>
            {currentScore.factors.map((factor) => (
              <View key={factor.id} style={styles.factorCard}>
                <View style={styles.factorLeft}>
                  <Text style={styles.factorName}>{factor.name}</Text>
                  <Text style={styles.factorDescription}>{factor.description}</Text>
                </View>
                <View style={styles.factorRight}>
                  <View style={[styles.impactBadge, {
                    backgroundColor: factor.impact === 'high' ? colors.danger + '20' :
                                   factor.impact === 'medium' ? colors.warning + '20' :
                                   colors.info + '20'
                  }]}>
                    <Text style={[styles.impactBadgeText, {
                      color: factor.impact === 'high' ? colors.danger :
                             factor.impact === 'medium' ? colors.warning :
                             colors.info
                    }]}>
                      {factor.impact.charAt(0).toUpperCase() + factor.impact.slice(1)}
                    </Text>
                  </View>
                  <Text style={styles.factorValue}>{factor.value}%</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Floating Add Button */}
      {currentScore && (
        <TouchableOpacity 
          style={styles.floatingAddButton}
          onPress={() => setShowAddModal(true)}
        >
          <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.floatingAddGradient}>
            <Text style={styles.floatingAddIcon}>{icons.add}</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}

      {/* Add Score Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Credit Score</Text>
            
            <View style={styles.formField}>
              <Text style={styles.formLabel}>Credit Score (300-850)</Text>
              <TextInput
                style={styles.formInput}
                placeholder="e.g., 720"
                placeholderTextColor={colors.textTertiary}
                keyboardType="numeric"
                value={scoreInput}
                onChangeText={setScoreInput}
              />
            </View>
            
            <TouchableOpacity style={styles.modalButton} onPress={handleAddScore}>
              <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.modalButtonGradient}>
                <Text style={styles.modalButtonText}>Add Score</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.modalCancelButton} onPress={() => setShowAddModal(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerGradient: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: colors.textOnPrimary + 'CC',
    marginTop: spacing.xs,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    borderWidth: 3,
    borderColor: colors.card + '40',
  },
  scoreValue: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
  },
  scoreRange: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  scoreMeta: {
    alignItems: 'center',
  },
  scoreDate: {
    fontSize: fontSize.sm,
    color: colors.textOnPrimary + 'CC',
    marginBottom: spacing.sm,
  },
  scoreBadge: {
    backgroundColor: colors.card + '40',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadiusLarge,
  },
  scoreBadgeText: {
    fontSize: fontSize.sm,
    color: colors.textOnPrimary,
    fontWeight: '600',
  },
  emptyScoreContainer: {
    alignItems: 'center',
  },
  emptyScoreIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.card + '30',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyScoreIcon: {
    fontSize: 40,
  },
  emptyScoreTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textOnPrimary,
    marginBottom: spacing.sm,
  },
  emptyScoreSubtitle: {
    fontSize: fontSize.sm,
    color: colors.textOnPrimary + 'CC',
    marginBottom: spacing.lg,
  },
  emptyScoreButton: {
    width: '100%',
  },
  emptyScoreButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  emptyScoreButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textOnPrimary,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  factorCard: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadiusXL,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  factorLeft: {
    flex: 1,
  },
  factorName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  factorDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  factorRight: {
    alignItems: 'flex-end',
  },
  impactBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
    marginBottom: spacing.xs,
  },
  impactBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  factorValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  floatingAddButton: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    ...layout.shadow,
  },
  floatingAddGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingAddIcon: {
    fontSize: 24,
    color: colors.textOnPrimary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    margin: spacing.lg,
    ...layout.shadow,
  },
  modalTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  formField: {
    marginBottom: spacing.lg,
  },
  formLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  formInput: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modalButton: {
    marginBottom: spacing.md,
  },
  modalButtonGradient: {
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textOnPrimary,
  },
  modalCancelButton: {
    padding: spacing.md,
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});

export default CreditScoreScreen;
