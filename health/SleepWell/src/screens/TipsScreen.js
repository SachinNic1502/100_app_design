import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import TextIcon from '../components/TextIcon';

const TipsScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedTip, setExpandedTip] = useState(null);

  // Animation values
  const headerAnim = useRef(new Animated.Value(0)).current;
  const categoriesAnim = useRef(new Animated.Value(0)).current;
  const tipsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Header animation
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Categories animation with delay
    Animated.timing(categoriesAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    // Tips animation with delay
    Animated.timing(tipsAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const sleepTips = [
    {
      id: 1,
      category: 'routine',
      title: 'Establish a Consistent Sleep Schedule',
      shortDescription: 'Go to bed and wake up at the same time every day',
      detailedDescription: 'Maintaining a consistent sleep schedule helps regulate your body\'s internal clock (circadian rhythm). Try to go to bed and wake up within the same 30-minute window every day, even on weekends. This consistency improves sleep quality and makes it easier to fall asleep and wake up naturally.',
      icon: icons.clock,
      difficulty: 'easy',
      timeToImplement: '1 week',
      effectiveness: 9,
    },
    {
      id: 2,
      category: 'environment',
      title: 'Optimize Your Bedroom Environment',
      shortDescription: 'Create a sleep-friendly atmosphere in your bedroom',
      detailedDescription: 'Keep your bedroom cool (60-67°F), dark, and quiet. Use blackout curtains, earplugs, or a white noise machine if needed. Remove electronic devices that emit light. Your bed should be comfortable and reserved only for sleep and intimacy.',
      icon: icons.moon,
      difficulty: 'easy',
      timeToImplement: '1 day',
      effectiveness: 8,
    },
    {
      id: 3,
      category: 'lifestyle',
      title: 'Limit Screen Time Before Bed',
      shortDescription: 'Avoid electronic devices 1-2 hours before bedtime',
      detailedDescription: 'Blue light from phones, tablets, and computers can interfere with melatonin production. Stop using screens at least 1 hour before bed. If you must use devices, enable blue light filters or use apps that reduce blue light emission.',
      icon: icons.screen,
      difficulty: 'medium',
      timeToImplement: '1 day',
      effectiveness: 7,
    },
    {
      id: 4,
      category: 'diet',
      title: 'Watch Your Diet and Caffeine',
      shortDescription: 'Avoid heavy meals, caffeine, and alcohol before bed',
      detailedDescription: 'Stop consuming caffeine at least 6 hours before bedtime. Avoid large meals within 2-3 hours of sleep. While alcohol might make you drowsy initially, it disrupts sleep quality later in the night. Consider light snacks if you\'re hungry before bed.',
      icon: icons.caffeine,
      difficulty: 'medium',
      timeToImplement: '1 week',
      effectiveness: 8,
    },
    {
      id: 5,
      category: 'exercise',
      title: 'Exercise Regularly (But Not Too Close to Bedtime)',
      shortDescription: 'Regular physical activity promotes better sleep',
      detailedDescription: 'Aim for at least 30 minutes of moderate exercise most days, but avoid intense workouts within 2-3 hours of bedtime. Morning or afternoon exercise is ideal. Exercise helps reduce stress and anxiety, making it easier to fall asleep.',
      icon: icons.exercise,
      difficulty: 'medium',
      timeToImplement: '1 week',
      effectiveness: 7,
    },
    {
      id: 6,
      category: 'relaxation',
      title: 'Practice Relaxation Techniques',
      shortDescription: 'Develop a calming pre-sleep routine',
      detailedDescription: 'Try meditation, deep breathing, progressive muscle relaxation, or gentle stretching. Reading a book (not on a screen) or listening to calm music can also help. Create a 15-30 minute wind-down routine that signals to your body it\'s time to sleep.',
      icon: icons.meditation,
      difficulty: 'easy',
      timeToImplement: '3 days',
      effectiveness: 8,
    },
    {
      id: 7,
      category: 'stress',
      title: 'Manage Stress and Anxiety',
      shortDescription: 'Address mental health for better sleep quality',
      detailedDescription: 'Write down worries or to-do lists before bed to clear your mind. Practice mindfulness or journaling. Consider cognitive behavioral therapy for insomnia (CBT-I) if stress significantly impacts your sleep. Talking to a therapist can provide coping strategies.',
      icon: icons.stress,
      difficulty: 'hard',
      timeToImplement: '1 month',
      effectiveness: 9,
    },
    {
      id: 8,
      category: 'routine',
      title: 'Create a Bedtime Ritual',
      shortDescription: 'Consistent pre-sleep activities signal bedtime to your body',
      detailedDescription: 'Develop a routine that includes the same activities in the same order each night. This might include brushing teeth, changing into sleep clothes, reading, or gentle stretching. Consistency trains your brain to recognize these activities as sleep cues.',
      icon: icons.calendar,
      difficulty: 'easy',
      timeToImplement: '1 week',
      effectiveness: 7,
    },
  ];

  const categories = [
    { id: 'all', name: 'All Tips', icon: icons.tips },
    { id: 'routine', name: 'Routine', icon: icons.clock },
    { id: 'environment', name: 'Environment', icon: icons.moon },
    { id: 'lifestyle', name: 'Lifestyle', icon: icons.heart },
    { id: 'diet', name: 'Diet', icon: icons.caffeine },
    { id: 'exercise', name: 'Exercise', icon: icons.exercise },
    { id: 'relaxation', name: 'Relaxation', icon: icons.meditation },
    { id: 'stress', name: 'Stress', icon: icons.stress },
  ];

  const filteredTips = selectedCategory === 'all' 
    ? sleepTips 
    : sleepTips.filter(tip => tip.category === selectedCategory);

  const getDifficultyColor = (difficulty) => {
    const colorMap = {
      easy: colors.success,
      medium: colors.warning,
      hard: colors.error,
    };
    return colorMap[difficulty] || colors.textSecondary;
  };

  const getEffectivenessStars = (effectiveness) => {
    const fullStars = Math.floor(effectiveness / 2);
    const halfStar = effectiveness % 2 === 1;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
      stars += '⭐';
    }
    if (halfStar) {
      stars += '✨';
    }
    for (let i = fullStars + (halfStar ? 1 : 0); i < 5; i++) {
      stars += '☆';
    }
    
    return stars;
  };

  const toggleTipExpansion = (tipId) => {
    setExpandedTip(expandedTip === tipId ? null : tipId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[
            styles.headerContent,
            {
              opacity: headerAnim,
              transform: [{ translateY: headerAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-30, 0]
              }) }]
            }
          ]}>
            <Text style={styles.title}>Sleep Tips</Text>
            <Text style={styles.subtitle}>Evidence-based advice for better sleep</Text>
          </Animated.View>
        </LinearGradient>

        {/* Categories */}
        <Animated.View style={[
          styles.section,
          {
            opacity: categoriesAnim,
            transform: [{ translateY: categoriesAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.categories}>
              {categories.map(category => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryChip,
                    selectedCategory === category.id && styles.categoryChipActive
                  ]}
                  onPress={() => setSelectedCategory(category.id)}
                >
                  <TextIcon 
                    name={category.icon} 
                    size={16} 
                    color={selectedCategory === category.id ? colors.textLight : colors.primary} 
                  />
                  <Text style={[
                    styles.categoryText,
                    selectedCategory === category.id && styles.categoryTextActive
                  ]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </Animated.View>

        {/* Tips List */}
        <Animated.View style={[
          styles.section,
          {
            opacity: tipsAnim,
            transform: [{ translateY: tipsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Sleep Tips</Text>
          <View style={styles.tipsList}>
            {filteredTips.map((tip, index) => (
              <Animated.View
                key={tip.id}
                style={[
                  styles.tipCard,
                  {
                    opacity: tipsAnim,
                    transform: [{ 
                      translateY: tipsAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [20 + (index * 10), 0]
                      })
                    }]
                  }
                ]}
              >
                <TouchableOpacity onPress={() => toggleTipExpansion(tip.id)}>
                  <View style={styles.tipHeader}>
                    <View style={styles.tipIcon}>
                      <TextIcon name={tip.icon} size={28} color={colors.primary} />
                    </View>
                    <View style={styles.tipInfo}>
                      <Text style={styles.tipTitle}>{tip.title}</Text>
                      <Text style={styles.tipDescription}>{tip.shortDescription}</Text>
                    </View>
                    <TextIcon 
                      name={expandedTip === tip.id ? icons.chevronUp : icons.chevronDown} 
                      size={20} 
                      color={colors.textSecondary} 
                    />
                  </View>
                  
                  {expandedTip === tip.id && (
                    <Animated.View style={styles.expandedContent}>
                      <Text style={styles.detailedDescription}>{tip.detailedDescription}</Text>
                      
                      <View style={styles.tipMetadata}>
                        <View style={styles.metadataItem}>
                          <Text style={styles.metadataLabel}>Difficulty:</Text>
                          <Text style={[styles.metadataValue, { color: getDifficultyColor(tip.difficulty) }]}>
                            {tip.difficulty.charAt(0).toUpperCase() + tip.difficulty.slice(1)}
                          </Text>
                        </View>
                        <View style={styles.metadataItem}>
                          <Text style={styles.metadataLabel}>Time to implement:</Text>
                          <Text style={styles.metadataValue}>{tip.timeToImplement}</Text>
                        </View>
                        <View style={styles.metadataItem}>
                          <Text style={styles.metadataLabel}>Effectiveness:</Text>
                          <Text style={styles.metadataValue}>{getEffectivenessStars(tip.effectiveness)}</Text>
                        </View>
                      </View>
                    </Animated.View>
                  )}
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Quick Stats */}
        <Animated.View style={[
          styles.section,
          {
            opacity: tipsAnim,
            transform: [{ translateY: tipsAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>Sleep Science Facts</Text>
          <View style={styles.factsCard}>
            <View style={styles.factItem}>
              <TextIcon name={icons.brain} size={24} color={colors.primary} />
              <Text style={styles.factText}>Adults need 7-9 hours of sleep per night for optimal health</Text>
            </View>
            <View style={styles.factItem}>
              <TextIcon name={icons.heart} size={24} color={colors.primary} />
              <Text style={styles.factText}>Sleep deprivation increases risk of heart disease by 48%</Text>
            </View>
            <View style={styles.factItem}>
              <TextIcon name={icons.energy} size={24} color={colors.primary} />
              <Text style={styles.factText}>Just one night of poor sleep can decrease cognitive performance by 30%</Text>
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
    backgroundColor: colors.surface,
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
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  categories: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  categoryTextActive: {
    color: colors.textLight,
  },
  tipsList: {
    gap: spacing.md,
  },
  tipCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  tipInfo: {
    flex: 1,
  },
  tipTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  tipDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  expandedContent: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  detailedDescription: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  tipMetadata: {
    gap: spacing.sm,
  },
  metadataItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metadataLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  metadataValue: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  factsCard: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    ...layout.shadow,
  },
  factItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  factText: {
    flex: 1,
    marginLeft: spacing.md,
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    lineHeight: 20,
  },
});

export default TipsScreen;
