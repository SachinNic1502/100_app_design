import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
  Alert,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout } from '../constants/responsive';
import TextIcon from '../components/TextIcon';
import MealService from '../services/MealService';

const MealListScreen = ({ navigation }) => {
  const [meals, setMeals] = useState([]);
  const [filteredMeals, setFilteredMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadMeals();
  }, []);

  useEffect(() => {
    filterMeals();
  }, [meals, searchQuery, selectedDate]);

  const loadMeals = async () => {
    try {
      setLoading(true);
      const allMeals = await MealService.getAllMeals();
      setMeals(allMeals);
    } catch (error) {
      console.error('Error loading meals:', error);
      Alert.alert('Error', 'Failed to load meals');
    } finally {
      setLoading(false);
    }
  };

  const filterMeals = () => {
    let filtered = meals;

    // Filter by date if selected
    if (selectedDate) {
      filtered = filtered.filter(meal => meal.date === selectedDate);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(meal => 
        meal.name.toLowerCase().includes(query) ||
        meal.notes?.toLowerCase().includes(query)
      );
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    setFilteredMeals(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMeals();
    setRefreshing(false);
  };

  const handleDeleteMeal = (mealId) => {
    Alert.alert(
      'Delete Meal',
      'Are you sure you want to delete this meal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await MealService.deleteMeal(mealId);
              await loadMeals();
              Alert.alert('Success', 'Meal deleted successfully');
            } catch (error) {
              console.error('Error deleting meal:', error);
              Alert.alert('Error', 'Failed to delete meal');
            }
          },
        },
      ]
    );
  };

  const renderMealItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.mealItem}
      onPress={() => navigation.navigate('MealDetail', { mealId: item.id })}
    >
      <View style={styles.mealHeader}>
        <Text style={styles.mealName}>{item.name}</Text>
        <View style={styles.mealActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('MealDetail', { mealId: item.id })}
          >
            <TextIcon name={icons.edit} size={responsive.iconSize.sm} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => handleDeleteMeal(item.id)}
          >
            <TextIcon name={icons.delete} size={responsive.iconSize.sm} color={colors.error} />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.mealInfo}>
        <Text style={styles.mealDate}>{item.date}</Text>
        <Text style={styles.mealType}>{item.mealType}</Text>
      </View>

      <View style={styles.nutritionRow}>
        <View style={styles.nutritionItem}>
          <Text style={styles.nutritionValue}>{item.calories}</Text>
          <Text style={styles.nutritionLabel}>cal</Text>
        </View>
        <View style={styles.nutritionItem}>
          <Text style={styles.nutritionValue}>{item.protein}g</Text>
          <Text style={styles.nutritionLabel}>protein</Text>
        </View>
        <View style={styles.nutritionItem}>
          <Text style={styles.nutritionValue}>{item.carbs}g</Text>
          <Text style={styles.nutritionLabel}>carbs</Text>
        </View>
        <View style={styles.nutritionItem}>
          <Text style={styles.nutritionValue}>{item.fats}g</Text>
          <Text style={styles.nutritionLabel}>fats</Text>
        </View>
      </View>

      {item.notes && (
        <Text style={styles.mealNotes} numberOfLines={2}>{item.notes}</Text>
      )}
    </TouchableOpacity>
  );

  const getTotalNutrition = () => {
    return filteredMeals.reduce((totals, meal) => ({
      calories: totals.calories + (meal.calories || 0),
      protein: totals.protein + (meal.protein || 0),
      carbs: totals.carbs + (meal.carbs || 0),
      fats: totals.fats + (meal.fats || 0),
    }), { calories: 0, protein: 0, carbs: 0, fats: 0 });
  };

  const totals = getTotalNutrition();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Meals</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('MealDetail')}
        >
          <TextIcon name={icons.add} size={responsive.iconSize.md} color={colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchInput}>
          <TextIcon name={icons.search} size={responsive.iconSize.md} color={colors.textSecondary} />
          <TextInput
            style={styles.searchText}
            placeholder="Search meals..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.textSecondary}
          />
        </View>
      </View>

      {filteredMeals.length > 0 && (
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Daily Summary</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totals.calories}</Text>
              <Text style={styles.summaryLabel}>Calories</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totals.protein}g</Text>
              <Text style={styles.summaryLabel}>Protein</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totals.carbs}g</Text>
              <Text style={styles.summaryLabel}>Carbs</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totals.fats}g</Text>
              <Text style={styles.summaryLabel}>Fats</Text>
            </View>
          </View>
        </View>
      )}

      <FlatList
        data={filteredMeals}
        renderItem={renderMealItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <TextIcon name={icons.restaurant} size={responsive.iconSize.xxxl} color={colors.textSecondary} />
            <Text style={styles.emptyTitle}>No meals found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery ? 'Try a different search term' : 'Add your first meal to get started'}
            </Text>
            {!searchQuery && (
              <TouchableOpacity 
                style={styles.emptyButton}
                onPress={() => navigation.navigate('MealDetail')}
              >
                <TextIcon name={icons.add} size={responsive.iconSize.md} color={colors.white} />
                <Text style={styles.emptyButtonText}>Add First Meal</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsive.padding.container,
    paddingVertical: responsive.padding.md,
    backgroundColor: colors.primary,
  },
  headerTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.white,
  },
  addButton: {
    width: responsive.dimensions.buttonHeight / 1.5,
    height: responsive.dimensions.buttonHeight / 1.5,
    borderRadius: responsive.dimensions.buttonHeight / 3,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    padding: responsive.padding.container,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: responsive.padding.md,
    paddingVertical: responsive.padding.md,
    borderRadius: responsive.dimensions.borderRadius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchText: {
    flex: 1,
    marginLeft: responsive.spacing.sm,
    fontSize: responsive.fontSize.base,
    color: colors.textPrimary,
  },
  summaryCard: {
    margin: responsive.padding.container,
    padding: responsive.padding.xlarge,
    backgroundColor: colors.surface,
    borderRadius: responsive.dimensions.borderRadius,
    ...layout.shadow,
  },
  summaryTitle: {
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: responsive.spacing.md,
    textAlign: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.primary,
  },
  summaryLabel: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    marginTop: responsive.spacing.xs,
  },
  listContainer: {
    padding: responsive.padding.container,
  },
  mealItem: {
    backgroundColor: colors.surface,
    padding: responsive.padding.xlarge,
    marginBottom: responsive.spacing.md,
    borderRadius: responsive.dimensions.borderRadius,
    ...layout.shadow,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: responsive.spacing.sm,
  },
  mealName: {
    fontSize: responsive.fontSize.lg,
    fontWeight: '500',
    color: colors.textPrimary,
    flex: 1,
  },
  mealActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: responsive.spacing.sm,
    marginLeft: responsive.spacing.sm,
  },
  mealInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsive.spacing.md,
  },
  mealDate: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
  },
  mealType: {
    fontSize: responsive.fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  nutritionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: responsive.spacing.sm,
  },
  nutritionItem: {
    alignItems: 'center',
  },
  nutritionValue: {
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  nutritionLabel: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
  },
  mealNotes: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsive.spacing.xxxl,
  },
  emptyTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: '500',
    color: colors.textPrimary,
    marginTop: responsive.spacing.md,
  },
  emptySubtitle: {
    fontSize: responsive.fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: responsive.spacing.sm,
    marginBottom: responsive.spacing.xlarge,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: responsive.padding.xlarge,
    paddingVertical: responsive.padding.md,
    borderRadius: responsive.dimensions.borderRadius,
  },
  emptyButtonText: {
    color: colors.white,
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    marginLeft: responsive.spacing.sm,
  },
});

export default MealListScreen;
