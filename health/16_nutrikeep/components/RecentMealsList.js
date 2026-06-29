import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';

const getMealIcon = (type) => {
  switch (type) {
    case 'breakfast':
      return icons.breakfast;
    case 'lunch':
      return icons.lunch;
    case 'dinner':
      return icons.dinner;
    case 'snack':
      return icons.snack;
    default:
      return icons.restaurant;
  }
};

const getMealColor = (type) => {
  switch (type) {
    case 'breakfast':
      return '#FF9800';
    case 'lunch':
      return '#4CAF50';
    case 'dinner':
      return '#2196F3';
    case 'snack':
      return '#9C27B0';
    default:
      return colors.textSecondary;
  }
};

const RecentMealsList = ({ meals = [], onRefresh }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {meals.length > 0 ? meals.map((meal) => (
        <TouchableOpacity key={meal.id} style={styles.mealCard}>
          <View style={styles.mealHeader}>
            <View style={[styles.iconContainer, { backgroundColor: `${getMealColor(meal.type)}20` }]}>
              <Icon 
                name={getMealIcon(meal.type)} 
                size={20} 
                color={getMealColor(meal.type)} 
              />
            </View>
            <Text style={styles.mealTime}>{formatTime(meal.createdAt)}</Text>
          </View>
          
          <Text style={styles.mealName} numberOfLines={2}>
            {meal.foodName}
          </Text>
          
          <View style={styles.calorieContainer}>
            <Icon name={icons.localFireDepartment} size={14} color={colors.secondary} />
            <Text style={styles.calorieText}>{meal.calories} cal</Text>
          </View>
        </TouchableOpacity>
      )) : (
        <View style={styles.noMealsContainer}>
          <Icon name={icons.restaurant} size={32} color={colors.textSecondary} />
          <Text style={styles.noMealsText}>No meals today</Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  mealCard: {
    width: 160,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  mealTime: {
    fontSize: typography.caption,
    color: colors.textSecondary,
    flex: 1,
  },
  mealName: {
    fontSize: typography.body,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: 8,
    minHeight: 40,
  },
  calorieContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calorieText: {
    fontSize: typography.caption,
    color: colors.secondary,
    fontWeight: '500',
    marginLeft: 4,
  },
  noMealsContainer: {
    width: 160,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  noMealsText: {
    fontSize: typography.caption,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default RecentMealsList;
