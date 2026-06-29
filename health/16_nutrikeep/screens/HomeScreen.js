import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Font from 'expo-font';
import { PieChart } from 'react-native-chart-kit';

import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { icons } from '../constants/icons';
import responsive, { spacing, fontSize, dimensions, layout, device } from '../constants/responsive';
import TextIcon from '../components/TextIcon';
import MacroChart from '../components/MacroChart';
import QuickAddButton from '../components/QuickAddButton';
import RecentMealsList from '../components/RecentMealsList';
import WaterTracker from '../components/WaterTracker';
import DailyTipCard from '../components/DailyTipCard';
import MealService from '../services/MealService';
import WaterService from '../services/WaterService';
import ProgressService from '../services/ProgressService';
import StorageService from '../services/StorageService';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [todayStats, setTodayStats] = useState({
    caloriesConsumed: 0,
    caloriesGoal: 2000,
    protein: 0,
    carbs: 0,
    fats: 0,
    water: 0,
    waterGoal: 8,
  });
  const [recentMeals, setRecentMeals] = useState([]);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFonts();
    loadTodayData();
  }, []);

  const loadFonts = async () => {
    try {
      await Font.loadAsync({
        'MaterialIcons': require('@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/MaterialIcons.ttf'),
      });
      setFontsLoaded(true);
    } catch (error) {
      console.log('Error loading fonts:', error);
      setFontsLoaded(true); // Continue even if fonts don't load
    }
  };

  const handleAddMeal = (mealType) => {
    navigation.navigate('MealPlanner', {
      screen: 'MealDetail',
      params: {
        date: new Date().toISOString().split('T')[0],
        mealType: mealType || 'Breakfast',
      },
    });
  };

  const loadTodayData = async () => {
    try {
      setLoading(true);
      
      // Load today's nutrition totals
      const nutritionTotals = await MealService.getTodayNutritionTotals();
      const todayWaterData = await WaterService.getTodayWaterIntake();
      const todayMeals = await MealService.getTodayMeals();
      
      // Get daily goals
      const userProfile = await StorageService.getUserProfile();
      const waterGoal = await WaterService.getWaterGoal();
      
      setTodayStats({
        caloriesConsumed: nutritionTotals.calories || 0,
        caloriesGoal: userProfile?.dailyCalories || 2000,
        protein: nutritionTotals.protein || 0,
        carbs: nutritionTotals.carbs || 0,
        fats: nutritionTotals.fats || 0,
        water: todayWaterData?.glasses || 0,
        waterGoal: todayWaterData?.goal || 8,
      });
      
      setRecentMeals(todayMeals || []);
      
    } catch (error) {
      console.log('Error loading today data:', error);
      // Set default values on error
      setTodayStats({
        caloriesConsumed: 0,
        caloriesGoal: 2000,
        protein: 0,
        carbs: 0,
        fats: 0,
        water: 0,
        waterGoal: 8,
      });
      setRecentMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddWater = async () => {
    const success = await WaterService.addWater(1);
    if (success) {
      await loadTodayData(); // Refresh data
    }
  };

  const remainingCalories = todayStats.caloriesGoal - todayStats.caloriesConsumed;
  const caloriePercentage = (todayStats.caloriesConsumed / todayStats.caloriesGoal) * 100;

  const macroData = [
    {
      name: 'Protein',
      population: todayStats.protein || 0,
      color: '#4CAF50',
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
    {
      name: 'Carbs',
      population: todayStats.carbs || 0,
      color: '#FF9800',
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
    {
      name: 'Fat',
      population: todayStats.fats || 0,
      color: '#F44336',
      legendFontColor: colors.textSecondary,
      legendFontSize: 12,
    },
  ];

  if (!fontsLoaded || loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading NutriKeep...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header with Calorie Summary */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.headerCard}
        >
          <View style={styles.calorieSummary}>
            <View style={styles.calorieHeader}>
              <TextIcon name={icons.localFireDepartment} size={responsive.iconSize.lg} color={colors.white} />
              <Text style={styles.calorieTitle}>Today's Calories</Text>
            </View>
            <Text style={styles.calorieConsumed}>
              {todayStats.caloriesConsumed}
            </Text>
            <Text style={styles.calorieGoal}>
              of {todayStats.caloriesGoal} cal
            </Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${Math.min(caloriePercentage, 100)}%` }
                ]}
              />
            </View>
            <Text style={styles.remainingCalories}>
              {remainingCalories > 0 ? `${remainingCalories} cal remaining` : 'Goal reached! 🎉'}
            </Text>
          </View>
        </LinearGradient>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <TextIcon name={icons.trendingUp} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.statValue}>{todayStats.protein}g</Text>
            <Text style={styles.statLabel}>Protein</Text>
          </View>
          <View style={styles.statCard}>
            <TextIcon name={icons.grain} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.statValue}>{todayStats.carbs}g</Text>
            <Text style={styles.statLabel}>Carbs</Text>
          </View>
          <View style={styles.statCard}>
            <TextIcon name={icons.opacity} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.statValue}>{todayStats.fats}g</Text>
            <Text style={styles.statLabel}>Fats</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <QuickAddButton 
              icon={icons.addCircle}
              label="Add Meal"
              onPress={() => handleAddMeal('Breakfast')}
            />
            <QuickAddButton 
              icon={icons.scanner}
              label="Scan Food"
              onPress={() => navigation.navigate('Scanner')}
            />
            <QuickAddButton 
              icon={icons.waterDrop}
              label="Add Water"
              onPress={handleAddWater}
            />
            <QuickAddButton 
              icon={icons.progress}
              label="Progress"
              onPress={() => navigation.navigate('Progress')}
            />
          </View>
        </View>

        {/* Macro Nutrient Breakdown */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TextIcon name={icons.pieChart} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.sectionTitle}>Macro Nutrients</Text>
          </View>
          <View style={styles.macroChartContainer}>
            <PieChart
              data={macroData}
              width={width - responsive.padding.container * 2}
              height={responsive.verticalScale(200)}
              chartConfig={{
                color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              }}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </View>
          <View style={styles.macroLegend}>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: '#4CAF50' }]} />
              <Text style={styles.macroText}>Protein: {todayStats.protein}g</Text>
            </View>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: '#FF9800' }]} />
              <Text style={styles.macroText}>Carbs: {todayStats.carbs}g</Text>
            </View>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: '#F44336' }]} />
              <Text style={styles.macroText}>Fat: {todayStats.fats}g</Text>
            </View>
          </View>
        </View>

        {/* Water Intake Tracker */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TextIcon name={icons.waterDrop} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.sectionTitle}>Hydration</Text>
          </View>
          <WaterTracker 
            current={todayStats.water || 0} 
            goal={todayStats.waterGoal || 8}
            onAddWater={handleAddWater}
          />
        </View>

        {/* Recent Meals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TextIcon name={icons.restaurant} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.sectionTitle}>Recent Meals</Text>
          </View>
          <RecentMealsList meals={recentMeals} onRefresh={loadTodayData} />
        </View>

        {/* Daily Tip */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TextIcon name={icons.lightbulb} size={responsive.iconSize.md} color={colors.primary} />
            <Text style={styles.sectionTitle}>Daily Tip</Text>
          </View>
          <DailyTipCard />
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
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: responsive.spacing.md,
    fontSize: responsive.fontSize.base,
    color: colors.textSecondary,
  },
  headerCard: {
    marginHorizontal: responsive.padding.container,
    marginTop: responsive.spacing.md,
    paddingVertical: responsive.spacing.xxl,
    paddingHorizontal: responsive.padding.large,
    borderRadius: responsive.dimensions.borderRadius,
    ...layout.shadowLarge,
  },
  calorieSummary: {
    alignItems: 'center',
  },
  calorieHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.spacing.sm,
  },
  calorieTitle: {
    fontSize: responsive.fontSize.lg,
    fontWeight: '500',
    color: colors.white,
    marginLeft: responsive.spacing.sm,
  },
  calorieConsumed: {
    fontSize: responsive.fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.white,
  },
  calorieGoal: {
    fontSize: responsive.fontSize.base,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: responsive.spacing.md,
  },
  progressBar: {
    width: '100%',
    height: responsive.verticalScale(8),
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: responsive.dimensions.smallBorderRadius,
    overflow: 'hidden',
    marginBottom: responsive.spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.white,
    borderRadius: responsive.dimensions.smallBorderRadius,
  },
  remainingCalories: {
    fontSize: responsive.fontSize.base,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: responsive.padding.container,
    marginTop: responsive.spacing.lg,
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingVertical: responsive.padding.xlarge,
    paddingHorizontal: responsive.padding.large,
    borderRadius: responsive.dimensions.borderRadius,
    minWidth: width * 0.25,
    ...layout.shadow,
  },
  statValue: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginVertical: responsive.spacing.xs,
  },
  statLabel: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    marginHorizontal: responsive.padding.container,
    marginTop: responsive.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsive.spacing.md,
  },
  sectionTitle: {
    fontSize: responsive.fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginLeft: responsive.spacing.sm,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macroChartContainer: {
    alignItems: 'center',
    marginVertical: responsive.spacing.md,
    backgroundColor: colors.surface,
    borderRadius: responsive.dimensions.borderRadius,
    paddingVertical: responsive.padding.large,
    ...layout.shadow,
  },
  macroLegend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: responsive.spacing.md,
  },
  macroItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  macroDot: {
    width: responsive.dimensions.smallBorderRadius,
    height: responsive.dimensions.smallBorderRadius,
    borderRadius: responsive.dimensions.smallBorderRadius / 2,
    marginRight: responsive.spacing.sm,
  },
  macroText: {
    fontSize: responsive.fontSize.sm,
    color: colors.textSecondary,
  },
});

export default HomeScreen;
