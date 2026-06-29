import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout } from '../constants/responsive';
import TextIcon from '../components/TextIcon';
import MealService from '../services/MealService';

const MealPlannerScreen = ({ navigation }) => {
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  const [meals, setMeals] = React.useState({});

  React.useEffect(() => {
    loadMeals();
  }, []);

  const loadMeals = async () => {
    try {
      const allMeals = await MealService.getAllMeals();
      const mealsByDayAndType = {};
      
      allMeals.forEach(meal => {
        const day = new Date(meal.date).toLocaleDateString('en', { weekday: 'short' });
        const key = `${day}-${meal.mealType}`;
        if (!mealsByDayAndType[key]) {
          mealsByDayAndType[key] = [];
        }
        mealsByDayAndType[key].push(meal);
      });
      
      setMeals(mealsByDayAndType);
    } catch (error) {
      console.error('Error loading meals:', error);
    }
  };

  const handleAddMeal = (day, mealType) => {
    navigation.navigate('MealDetail', {
      date: getNextDateForDay(day),
      mealType: mealType,
    });
  };

  const handleViewMeal = (meal) => {
    navigation.navigate('MealDetail', { mealId: meal.id });
  };

  const handleViewAllMeals = () => {
    navigation.navigate('MealList');
  };

  const getNextDateForDay = (day) => {
    const dayIndex = weekDays.indexOf(day);
    const today = new Date();
    const currentDayIndex = today.getDay();
    const daysUntilNextDay = (dayIndex - currentDayIndex + 7) % 7 || 7;
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + daysUntilNextDay);
    return nextDate.toISOString().split('T')[0];
  };

  const renderMealSlot = (day, mealType) => {
    const key = `${day}-${mealType}`;
    const dayMeals = meals[key] || [];

    return (
      <View key={key} style={styles.mealSlot}>
        <TouchableOpacity 
          style={styles.mealContent}
          onPress={() => dayMeals.length > 0 ? handleViewMeal(dayMeals[0]) : handleAddMeal(day, mealType)}
        >
          {dayMeals.length > 0 ? (
            <View>
              <Text style={styles.mealName}>{dayMeals[0].name}</Text>
              <Text style={styles.mealCalories}>{dayMeals[0].calories} cal</Text>
              {dayMeals.length > 1 && (
                <Text style={styles.moreMeals}>+{dayMeals.length - 1} more</Text>
              )}
            </View>
          ) : (
            <View style={styles.emptySlot}>
              <TextIcon name={icons.addCircle} size={responsive.iconSize.lg} color={colors.textSecondary} />
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Meal Planner</Text>
        <TouchableOpacity style={styles.viewAllButton} onPress={handleViewAllMeals}>
          <TextIcon name={icons.restaurant} size={responsive.iconSize.md} color={colors.white} />
          <Text style={styles.viewAllText}>All Meals</Text>
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.weekContainer}>
          {weekDays.map((day) => (
            <View key={day} style={styles.dayColumn}>
              <Text style={styles.dayLabel}>{day}</Text>
              {mealTypes.map((mealType) => renderMealSlot(day, mealType))}
            </View>
          ))}
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: responsive.padding.container,
    paddingVertical: responsive.padding.xlarge,
    borderBottomLeftRadius: responsive.dimensions.xxlBorderRadius,
    borderBottomRightRadius: responsive.dimensions.xxlBorderRadius,
  },
  headerTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.white,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: responsive.padding.md,
    paddingVertical: responsive.padding.sm,
    borderRadius: responsive.dimensions.borderRadius,
  },
  viewAllText: {
    color: colors.white,
    fontSize: responsive.fontSize.sm,
    fontWeight: '500',
    marginLeft: responsive.spacing.sm,
  },
  content: {
    flex: 1,
    padding: responsive.padding.container,
    marginTop: responsive.spacing.md,
  },
  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayColumn: {
    flex: 1,
    marginHorizontal: responsive.spacing.xs,
  },
  dayLabel: {
    fontSize: responsive.fontSize.base,
    fontWeight: '500',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: responsive.spacing.sm,
    paddingVertical: responsive.spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: responsive.dimensions.smallBorderRadius,
    ...layout.shadow,
  },
  mealSlot: {
    marginBottom: responsive.spacing.sm,
  },
  mealContent: {
    backgroundColor: colors.surface,
    padding: responsive.padding.sm,
    borderRadius: responsive.dimensions.smallBorderRadius,
    minHeight: responsive.verticalScale(60),
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...layout.shadow,
  },
  mealName: {
    fontSize: responsive.fontSize.sm,
    fontWeight: '500',
    color: colors.textPrimary,
    marginBottom: responsive.spacing.xs,
  },
  mealCalories: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
  },
  moreMeals: {
    fontSize: responsive.fontSize.sm,
    color: colors.primary,
    fontStyle: 'italic',
  },
  emptySlot: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsive.spacing.sm,
  },
});

export default MealPlannerScreen;
