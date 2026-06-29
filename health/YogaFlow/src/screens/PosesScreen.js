import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Modal,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useYogaStore, YOGA_POSES } from '../store/yogaStore';
import TextIcon from '../components/TextIcon';

const PosesScreen = () => {
  const { 
    favoritePoses, 
    preferredLevel,
    getPose,
    toggleFavoritePose,
    setPreferredLevel,
  } = useYogaStore();
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPose, setSelectedPose] = useState(null);
  const [showTutorial, setShowTutorial] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState(preferredLevel);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);
  
  const categories = [
    { id: 'all', name: 'All Poses', icon: '🧘' },
    { id: 'standing', name: 'Standing', icon: '🧍' },
    { id: 'seated', name: 'Seated', icon: '🪑' },
    { id: 'balancing', name: 'Balancing', icon: '⚖️' },
    { id: 'backbends', name: 'Backbends', icon: '🔄' },
    { id: 'inversions', name: 'Inversions', icon: '🔄' },
    { id: 'resting', name: 'Resting', icon: '😌' },
    { id: 'warmup', name: 'Warm-up', icon: '🔥' },
  ];
  
  const levels = [
    { id: 'beginner', name: 'Beginner', icon: icons.beginner },
    { id: 'intermediate', name: 'Intermediate', icon: icons.intermediate },
    { id: 'advanced', name: 'Advanced', icon: icons.advanced },
  ];
  
  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner': return colors.beginner;
      case 'intermediate': return colors.intermediate;
      case 'advanced': return colors.advanced;
      default: return colors.primary;
    }
  };
  
  const getFilteredPoses = () => {
    let filtered = YOGA_POSES;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(pose => pose.category === selectedCategory);
    }
    
    if (selectedLevel !== 'all') {
      filtered = filtered.filter(pose => pose.level === selectedLevel);
    }
    
    return filtered;
  };
  
  const handleLevelChange = (level) => {
    setSelectedLevel(level);
    setPreferredLevel(level);
  };
  const openPoseDetails = (pose) => {
    setSelectedPose(pose);
  };
  
  const closePoseDetails = () => {
    setSelectedPose(null);
  };
  
  const renderPoseCard = (pose) => {
    const isFavorite = favoritePoses.includes(pose.id);
    const levelColor = getLevelColor(pose.level);
    
    return (
      <TouchableOpacity 
        key={pose.id} 
        style={styles.poseCard}
        onPress={() => openPoseDetails(pose)}
      >
        <View style={styles.poseHeader}>
          <Text style={styles.poseIcon}>{pose.icon}</Text>
          <View style={styles.poseInfo}>
            <Text style={styles.poseName}>{pose.name}</Text>
            <Text style={styles.poseSanskrit}>{pose.sanskrit}</Text>
          </View>
          <TouchableOpacity 
            style={styles.favoriteBtn}
            onPress={() => toggleFavoritePose(pose.id)}
          >
            <TextIcon 
              name={isFavorite ? '❤️' : '🤍'} 
              size={20} 
              color={isFavorite ? colors.error : colors.textMuted} 
            />
          </TouchableOpacity>
        </View>
        
        <View style={styles.poseMeta}>
          <View style={[styles.levelBadge, { backgroundColor: levelColor + '20' }]}>
            <Text style={[styles.levelText, { color: levelColor }]}>
              {pose.level}
            </Text>
          </View>
          <View style={styles.durationBadge}>
            <TextIcon name={icons.duration} size={14} color={colors.textSecondary} />
            <Text style={styles.durationText}>{pose.duration}s</Text>
          </View>
        </View>
        
        <View style={styles.benefitsSection}>
          <Text style={styles.benefitsTitle}>Benefits:</Text>
          <View style={styles.benefitsList}>
            {pose.benefits.slice(0, 2).map((benefit, index) => (
              <Text key={`${pose.id}-benefit-${index}`} style={styles.benefitItem}>• {benefit}</Text>
            ))}
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  
  const filteredPoses = getFilteredPoses();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Yoga Poses</Text>
            <Text style={styles.subtitle}>Explore and master yoga poses</Text>
            <TouchableOpacity 
              style={styles.tutorialBtn}
              onPress={() => setShowTutorial(true)}
            >
              <TextIcon name={icons.info} size={20} color={colors.textLight} />
              <Text style={styles.tutorialText}>Tutorial</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {/* Level Filter */}
          <View style={styles.levelSection}>
            <Text style={styles.sectionTitle}>Difficulty Level</Text>
            <View style={styles.levelFilter}>
              {levels.map((level) => (
                <TouchableOpacity
                  key={level.id}
                  style={[
                    styles.levelOption,
                    selectedLevel === level.id && { 
                      backgroundColor: getLevelColor(level.id) + '20',
                      borderColor: getLevelColor(level.id),
                    },
                  ]}
                  onPress={() => handleLevelChange(level.id)}
                >
                  <Text style={styles.levelOptionIcon}>{level.icon}</Text>
                  <Text style={[
                    styles.levelOptionText,
                    selectedLevel === level.id && { color: getLevelColor(level.id) },
                  ]}>
                    {level.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* Category Filter */}
          <View style={styles.categorySection}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.categoryChip,
                    selectedCategory === category.id && styles.categoryChipSelected,
                  ]}
                  onPress={() => setSelectedCategory(category.id)}
                >
                  <Text style={styles.categoryIcon}>{category.icon}</Text>
                  <Text style={[
                    styles.categoryText,
                    selectedCategory === category.id && styles.categoryTextSelected,
                  ]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          
          {/* Poses List */}
          <View style={styles.posesSection}>
            <Text style={styles.sectionTitle}>
              {filteredPoses.length} {selectedCategory === 'all' ? 'Poses' : categories.find(c => c.id === selectedCategory)?.name}
            </Text>
            {filteredPoses.length === 0 ? (
              <View style={styles.emptyCard}>
                <TextIcon name={icons.search} size={32} color={colors.textMuted} />
                <Text style={styles.emptyText}>No poses found</Text>
                <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
              </View>
            ) : (
              filteredPoses.map(renderPoseCard)
            )}
          </View>
          
          {/* Favorites Preview */}
          {favoritePoses.length > 0 && (
            <View style={styles.favoritesSection}>
              <Text style={styles.sectionTitle}>Your Favorites</Text>
              <View style={styles.favoritesGrid}>
                {favoritePoses.slice(0, 6).map((poseId) => {
                  const pose = getPose(poseId);
                  if (!pose) return null;
                  return (
                    <TouchableOpacity 
                      key={poseId} 
                      style={styles.favoriteCard}
                      onPress={() => openPoseDetails(pose)}
                    >
                      <Text style={styles.favoriteIcon}>{pose.icon}</Text>
                      <Text style={styles.favoriteName} numberOfLines={1}>
                        {pose.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </Animated.View>
      </ScrollView>
      
      {/* Pose Details Modal */}
      <Modal
        visible={!!selectedPose}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={closePoseDetails}
      >
        {selectedPose && (
          <SafeAreaView style={styles.modalContainer}>
            <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.modalHeader}>
              <View style={styles.modalHeaderContent}>
                <TouchableOpacity onPress={closePoseDetails} style={styles.closeBtn}>
                  <TextIcon name={icons.back} size={24} color={colors.textLight} />
                </TouchableOpacity>
                <Text style={styles.modalTitle}>{selectedPose.name}</Text>
                <TouchableOpacity 
                  style={styles.favoriteModalBtn}
                  onPress={() => toggleFavoritePose(selectedPose.id)}
                >
                  <TextIcon 
                    name={favoritePoses.includes(selectedPose.id) ? '❤️' : '🤍'} 
                    size={24} 
                    color={colors.textLight} 
                  />
                </TouchableOpacity>
              </View>
            </LinearGradient>
            
            <ScrollView style={styles.modalContent}>
              <View style={styles.poseDetailCard}>
                {selectedPose.image && (
                  <Image 
                    source={{ uri: selectedPose.image }} 
                    style={styles.poseImage}
                    resizeMode="cover"
                  />
                )}
                <Text style={styles.poseDetailIcon}>{selectedPose.icon}</Text>
                <Text style={styles.poseDetailSanskrit}>{selectedPose.sanskrit}</Text>
                
                <View style={styles.poseDetailMeta}>
                  <View style={[styles.levelBadge, { backgroundColor: getLevelColor(selectedPose.level) + '20' }]}>
                    <Text style={[styles.levelText, { color: getLevelColor(selectedPose.level) }]}>
                      {selectedPose.level}
                    </Text>
                  </View>
                  <View style={styles.durationBadge}>
                    <TextIcon name={icons.duration} size={16} color={colors.textSecondary} />
                    <Text style={styles.durationText}>{selectedPose.duration}s hold</Text>
                  </View>
                </View>
                
                <View style={styles.instructionsSection}>
                  <Text style={styles.instructionsTitle}>Instructions:</Text>
                  {selectedPose.instructions.map((instruction, index) => (
                    <Text key={`${selectedPose.id}-instruction-${index}`} style={styles.instructionItem}>
                      {index + 1}. {instruction}
                    </Text>
                  ))}
                </View>
                
                <View style={styles.benefitsSection}>
                  <Text style={styles.benefitsTitle}>Benefits:</Text>
                  {selectedPose.benefits.map((benefit, index) => (
                    <Text key={`${selectedPose.id}-modal-benefit-${index}`} style={styles.benefitItem}>• {benefit}</Text>
                  ))}
                </View>
              </View>
            </ScrollView>
          </SafeAreaView>
        )}
      </Modal>
      
      {/* Tutorial Modal */}
      <Modal
        visible={showTutorial}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowTutorial(false)}
      >
        <View style={styles.tutorialOverlay}>
          <View style={styles.tutorialCard}>
            <Text style={styles.tutorialTitle}>How to Use Yoga Poses</Text>
            
            <View style={styles.tutorialSection}>
              <TextIcon name={icons.search} size={24} color={colors.primary} />
              <Text style={styles.tutorialSectionTitle}>Browse Poses</Text>
              <Text style={styles.tutorialText}>
                Filter poses by difficulty level and category to find the perfect practice for you.
              </Text>
            </View>
            
            <View style={styles.tutorialSection}>
              <TextIcon name={icons.heart} size={24} color={colors.error} />
              <Text style={styles.tutorialSectionTitle}>Save Favorites</Text>
              <Text style={styles.tutorialText}>
                Tap the heart icon to save your favorite poses for quick access.
              </Text>
            </View>
            
            <View style={styles.tutorialSection}>
              <TextIcon name={icons.info} size={24} color={colors.info} />
              <Text style={styles.tutorialSectionTitle}>View Details</Text>
              <Text style={styles.tutorialText}>
                Tap any pose card to see detailed instructions, benefits, and proper form.
              </Text>
            </View>
            
            <TouchableOpacity 
              style={styles.tutorialCloseBtn}
              onPress={() => setShowTutorial(false)}
            >
              <Text style={styles.tutorialCloseBtnText}>Got it!</Text>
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
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  levelSection: {
    marginBottom: spacing.xl,
  },
  levelFilter: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  levelOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
    ...layout.shadow,
  },
  levelOptionIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  levelOptionText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  categorySection: {
    marginBottom: spacing.xl,
  },
  categoryScroll: {
    marginBottom: spacing.md,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipSelected: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  categoryIcon: {
    fontSize: 16,
    marginRight: spacing.xs,
  },
  categoryText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  categoryTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  posesSection: {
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
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  poseCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  poseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  poseIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  poseInfo: {
    flex: 1,
  },
  poseName: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  poseSanskrit: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },
  favoriteBtn: {
    padding: spacing.sm,
  },
  poseMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  levelBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  levelText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.borderLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    gap: spacing.xs,
  },
  durationText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  benefitsSection: {
    marginTop: spacing.sm,
  },
  benefitsTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  benefitsList: {
    gap: spacing.xs,
  },
  benefitItem: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  viewDetailsSection: {
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    alignItems: 'center',
  },
  viewDetailsText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
  },
  favoritesSection: {
    marginBottom: spacing.xl,
  },
  favoritesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  favoriteCard: {
    flex: 1,
    minWidth: '30%',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    alignItems: 'center',
    ...layout.shadow,
  },
  favoriteIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  favoriteName: {
    fontSize: fontSize.xs,
    color: colors.textPrimary,
    textAlign: 'center',
    fontWeight: '500',
  },
tutorialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  tutorialText: {
    color: colors.textLight,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    paddingTop: 20,
    paddingBottom: 30,
  },
  modalHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  closeBtn: {
    padding: spacing.sm,
  },
  modalTitle: {
    flex: 1,
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textLight,
    textAlign: 'center',
  },
  favoriteModalBtn: {
    padding: spacing.sm,
  },
  modalContent: {
    flex: 1,
    padding: spacing.lg,
  },
  poseDetailCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    ...layout.shadowLarge,
  },
  poseImage: {
    width: '100%',
    height: 200,
    borderRadius: dimensions.borderRadius,
    marginBottom: spacing.lg,
  },
  poseDetailIcon: {
    fontSize: 64,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  poseDetailSanskrit: {
    fontSize: fontSize.lg,
    color: colors.textSecondary,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  poseDetailMeta: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  instructionsSection: {
    marginBottom: spacing.xl,
  },
  instructionsTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  instructionItem: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.sm,
  },
  tutorialOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  tutorialCard: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadiusLarge,
    padding: spacing.xl,
    maxWidth: 400,
    width: '100%',
    ...layout.shadowLarge,
  },
  tutorialTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  tutorialSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  tutorialSectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  tutorialText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  tutorialCloseBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: dimensions.borderRadius,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  tutorialCloseBtnText: {
    color: colors.textLight,
    fontSize: fontSize.base,
    fontWeight: '600',
  },
});

export default PosesScreen;
