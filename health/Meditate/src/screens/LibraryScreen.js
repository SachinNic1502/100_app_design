import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useMeditationStore } from '../store/meditationStore';
import TextIcon from '../components/TextIcon';

const LibraryScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All', icon: icons.library },
    { id: 'mindfulness', name: 'Mindfulness', icon: icons.mindfulness },
    { id: 'sleep', name: 'Sleep', icon: icons.sleep },
    { id: 'focus', name: 'Focus', icon: icons.focus },
    { id: 'anxiety', name: 'Anxiety', icon: icons.anxiety },
    { id: 'gratitude', name: 'Gratitude', icon: icons.gratitude },
  ];

  const meditations = [
    {
      id: 1,
      title: 'Morning Mindfulness',
      duration: 300,
      category: 'mindfulness',
      sound: 'rain',
      description: 'Start your day with clarity and intention',
      difficulty: 'Beginner',
    },
    {
      id: 2,
      title: 'Deep Sleep Journey',
      duration: 900,
      category: 'sleep',
      sound: 'ocean',
      description: 'Drift into peaceful, restorative sleep',
      difficulty: 'Beginner',
    },
    {
      id: 3,
      title: 'Focus Enhancement',
      duration: 600,
      category: 'focus',
      sound: 'forest',
      description: 'Improve concentration and mental clarity',
      difficulty: 'Intermediate',
    },
    {
      id: 4,
      title: 'Anxiety Relief',
      duration: 450,
      category: 'anxiety',
      sound: 'soft-piano',
      description: 'Calm your mind and release tension',
      difficulty: 'Beginner',
    },
    {
      id: 5,
      title: 'Gratitude Practice',
      duration: 300,
      category: 'gratitude',
      sound: 'bells',
      description: 'Cultivate appreciation and positivity',
      difficulty: 'Beginner',
    },
    {
      id: 6,
      title: 'Body Scan Meditation',
      duration: 600,
      category: 'mindfulness',
      sound: 'rain',
      description: 'Progressive relaxation for the entire body',
      difficulty: 'Intermediate',
    },
  ];

  const filteredMeditations = meditations.filter(meditation => {
    const matchesCategory = selectedCategory === 'all' || meditation.category === selectedCategory;
    const matchesSearch = meditation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         meditation.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min`;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return colors.success;
      case 'Intermediate':
        return colors.warning;
      case 'Advanced':
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  const renderMeditationItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.meditationItem}
      onPress={() => navigation.navigate('SessionDetail', { meditationId: item.id })}
    >
      <View style={styles.meditationHeader}>
        <View style={styles.meditationInfo}>
          <Text style={styles.meditationTitle}>{item.title}</Text>
          <Text style={styles.meditationDescription}>{item.description}</Text>
          <View style={styles.meditationMeta}>
            <View style={styles.durationTag}>
              <TextIcon name={icons.timer} size={12} color={colors.textSecondary} />
              <Text style={styles.durationText}>{formatDuration(item.duration)}</Text>
            </View>
            <View style={[styles.difficultyTag, { backgroundColor: `${getDifficultyColor(item.difficulty)}20` }]}>
              <Text style={[styles.difficultyText, { color: getDifficultyColor(item.difficulty) }]}>
                {item.difficulty}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.playButton}>
          <TextIcon name={icons.play} size={20} color={colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.id && styles.categoryItemActive,
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <TextIcon name={item.icon} size={20} color={selectedCategory === item.id ? colors.primary : colors.textSecondary} />
      <Text style={[
        styles.categoryText,
        selectedCategory === item.id && styles.categoryTextActive,
      ]}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meditation Library</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <TextIcon name={icons.search} size={20} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search meditations..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.textSecondary}
          />
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Meditations List */}
      <View style={styles.meditationsContainer}>
        <Text style={styles.sectionTitle}>
          {selectedCategory === 'all' ? 'All Meditations' : categories.find(c => c.id === selectedCategory)?.name}
        </Text>
        <FlatList
          data={filteredMeditations}
          renderItem={renderMeditationItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.meditationsList}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    fontFamily: typography.headerFont,
  },
  searchContainer: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    ...layout.shadow,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    fontFamily: typography.bodyFont,
  },
  categoriesContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoriesList: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    borderRadius: dimensions.borderRadius,
    backgroundColor: colors.background,
    ...layout.shadow,
  },
  categoryItemActive: {
    backgroundColor: `${colors.primary}20`,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  categoryText: {
    marginLeft: spacing.sm,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontFamily: typography.subHeaderFont,
  },
  categoryTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  meditationsContainer: {
    flex: 1,
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
    fontFamily: typography.subHeaderFont,
  },
  meditationsList: {
    paddingBottom: spacing.lg,
  },
  meditationItem: {
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...layout.shadow,
  },
  meditationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  meditationInfo: {
    flex: 1,
  },
  meditationTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    fontFamily: typography.subHeaderFont,
  },
  meditationDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    fontFamily: typography.bodyFont,
  },
  meditationMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  durationTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadius / 2,
  },
  durationText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
    fontFamily: typography.bodyFont,
  },
  difficultyTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadius / 2,
  },
  difficultyText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    fontFamily: typography.bodyFont,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.md,
  },
});

export default LibraryScreen;
