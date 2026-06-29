import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, typography, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import { useWorkoutStore } from '../store/workoutStore';
import TextIcon from '../components/TextIcon';

const WorkoutsScreen = ({ navigation }) => {
  const { workouts, favorites, startWorkout } = useWorkoutStore();
  const [searchQuery, setSearchQuery] = React.useState('');

  // Filter workouts based on search
  const filteredWorkouts = workouts.filter(workout =>
    workout.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Animation values
  const categoriesAnim = useRef(new Animated.Value(0)).current;
  const exercisesAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Categories animation
    Animated.timing(categoriesAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Exercises animation with delay
    Animated.timing(exercisesAnim, {
      toValue: 1,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const categories = [
    { id: 'strength', name: 'Strength', icon: icons.strength, count: 45 },
    { id: 'cardio', name: 'Cardio', icon: icons.cardio, count: 32 },
    { id: 'hiit', name: 'HIIT', icon: icons.hiit, count: 18 },
    { id: 'yoga', name: 'Yoga', icon: icons.yoga, count: 24 },
  ];

  const exercises = [
    { id: 1, name: 'Bench Press', category: 'strength', equipment: 'barbell', difficulty: 'medium' },
    { id: 2, name: 'Squats', category: 'strength', equipment: 'barbell', difficulty: 'hard' },
    { id: 3, name: 'Running', category: 'cardio', equipment: 'bodyweight', difficulty: 'easy' },
    { id: 4, name: 'Deadlift', category: 'strength', equipment: 'barbell', difficulty: 'hard' },
    { id: 5, name: 'Burpees', category: 'hiit', equipment: 'bodyweight', difficulty: 'extreme' },
    { id: 6, name: 'Yoga Flow', category: 'yoga', equipment: 'bodyweight', difficulty: 'easy' },
  ];

  const filteredExercises = exercises.filter(ex => 
    ex.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Workout Library</Text>
        <View style={styles.searchBar}>
          <TextIcon name={icons.search} size={20} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search workouts..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.textSecondary}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <Animated.View style={[
          styles.categories,
          {
            opacity: categoriesAnim,
            transform: [{ translateY: categoriesAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          {categories.map(cat => (
            <TouchableOpacity key={cat.id} style={styles.categoryCard}>
              <TextIcon name={cat.icon} size={28} color={colors.primary} />
              <Text style={styles.categoryName}>{cat.name}</Text>
              <Text style={styles.categoryCount}>{cat.count} exercises</Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Workouts List */}
        <Animated.View style={[
          styles.exercisesSection,
          {
            opacity: exercisesAnim,
            transform: [{ translateY: exercisesAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [30, 0]
            }) }]
          }
        ]}>
          <Text style={styles.sectionTitle}>All Workouts</Text>
          {filteredWorkouts.map(workout => (
            <TouchableOpacity
              key={workout.id}
              style={styles.exerciseItem}
              onPress={() => startWorkout(workout)}
            >
              <View style={styles.exerciseIcon}>
                <TextIcon 
                  name={icons.strength} 
                  size={24} 
                  color={colors.primary} 
                />
              </View>
              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>{workout.name}</Text>
                <View style={styles.exerciseMeta}>
                  <Text style={styles.exerciseCategory}>{workout.exercises.length} exercises</Text>
                  <Text style={styles.exerciseCategory}>{workout.duration} min</Text>
                  {favorites.includes(workout.id) && (
                    <TextIcon name={icons.heart} size={16} color={colors.error} />
                  )}
                </View>
              </View>
              <TextIcon name={icons.chevronRight} size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}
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
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
    ...layout.shadow,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.md,
    marginLeft: spacing.sm,
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.lg,
    gap: spacing.md,
  },
  categoryCard: {
    width: '47%',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.lg,
    alignItems: 'center',
    ...layout.shadow,
  },
  categoryName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  categoryCount: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  exercisesSection: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadow,
  },
  exerciseIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  exerciseName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  exerciseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    gap: spacing.sm,
  },
  exerciseCategory: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  difficultyBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: dimensions.borderRadius / 2,
  },
  difficultyText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
});

export default WorkoutsScreen;
