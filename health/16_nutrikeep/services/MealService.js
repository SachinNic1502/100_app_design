import StorageService from './StorageService';

class MealService {
  constructor() {
    this.storageService = StorageService;
  }

  // Food database with common items
  foodDatabase = [
    { name: 'Apple', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, category: 'fruit' },
    { name: 'Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, category: 'fruit' },
    { name: 'Orange', calories: 62, protein: 1.2, carbs: 15, fat: 0.2, category: 'fruit' },
    { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, category: 'protein' },
    { name: 'Salmon', calories: 206, protein: 22, carbs: 0, fat: 13, category: 'protein' },
    { name: 'Eggs', calories: 78, protein: 6, carbs: 0.6, fat: 5, category: 'protein' },
    { name: 'Brown Rice', calories: 216, protein: 5, carbs: 45, fat: 1.8, category: 'grain' },
    { name: 'Quinoa', calories: 222, protein: 8, carbs: 39, fat: 3.6, category: 'grain' },
    { name: 'Whole Wheat Bread', calories: 80, protein: 4, carbs: 15, fat: 1, category: 'grain' },
    { name: 'Broccoli', calories: 55, protein: 3.7, carbs: 11, fat: 0.6, category: 'vegetable' },
    { name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, category: 'vegetable' },
    { name: 'Carrots', calories: 41, protein: 0.9, carbs: 10, fat: 0.2, category: 'vegetable' },
    { name: 'Greek Yogurt', calories: 100, protein: 17, carbs: 6, fat: 0.7, category: 'dairy' },
    { name: 'Milk', calories: 42, protein: 3.4, carbs: 5, fat: 1, category: 'dairy' },
    { name: 'Cheese', calories: 113, protein: 7, carbs: 1, fat: 9, category: 'dairy' },
    { name: 'Almonds', calories: 164, protein: 6, carbs: 6, fat: 14, category: 'nut' },
    { name: 'Peanut Butter', calories: 188, protein: 8, carbs: 6, fat: 16, category: 'nut' },
    { name: 'Olive Oil', calories: 119, protein: 0, carbs: 0, fat: 14, category: 'fat' },
    { name: 'Avocado', calories: 160, protein: 2, carbs: 9, fat: 15, category: 'fat' },
    { name: 'Oatmeal', calories: 158, protein: 6, carbs: 27, fat: 3, category: 'grain' },
  ];

  // Search food database
  searchFoods(query) {
    if (!query) return this.foodDatabase;
    
    const lowerQuery = query.toLowerCase();
    return this.foodDatabase.filter(food => 
      food.name.toLowerCase().includes(lowerQuery) ||
      food.category.toLowerCase().includes(lowerQuery)
    );
  }

  // Get food by name
  getFoodByName(name) {
    if (!name || typeof name !== 'string') {
      return null;
    }
    return this.foodDatabase.find(food => 
      food.name.toLowerCase() === name.toLowerCase()
    );
  }

  // Add a meal
  async addMeal(mealData) {
    const today = await StorageService.getTodayDateString();
    const meal = {
      ...mealData,
      date: today,
      type: mealData.type || 'snack', // breakfast, lunch, dinner, snack
      servings: mealData.servings || 1,
    };

    const success = await StorageService.addMeal(meal);
    if (success) {
      // Add to recent foods
      const food = this.getFoodByName(mealData.name) || {
        name: mealData.name,
        calories: mealData.calories || 0,
        protein: mealData.protein || 0,
        carbs: mealData.carbs || 0,
        fat: mealData.fat || 0,
        category: 'custom',
      };
      await StorageService.addRecentFood(food);
    }
    
    return success;
  }

  // Get meals for today
  async getTodayMeals() {
    const today = await StorageService.getTodayDateString();
    return await StorageService.getMealsByDate(today);
  }

  // Get meals for a specific date
  async getMealsByDate(date) {
    return await StorageService.getMealsByDate(date);
  }

  // Get meal by ID
  async getMealById(mealId) {
    const meals = await this.storageService.getMeals();
    return meals.find(meal => meal.id === mealId);
  }

  // Get all meals
  async getAllMeals() {
    return await this.storageService.getMeals();
  }

  // Update meal
  async updateMeal(mealId, updates) {
    return await this.storageService.updateMeal(mealId, updates);
  }

  // Delete meal
  async deleteMeal(mealId) {
    return await this.storageService.deleteMeal(mealId);
  }

  // Calculate daily nutrition totals
  async getTodayNutritionTotals() {
    const todayMeals = await this.getTodayMeals();
    
    const totals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      meals: todayMeals.length,
    };

    todayMeals.forEach(meal => {
      const multiplier = meal.servings || 1;
      totals.calories += (meal.calories || 0) * multiplier;
      totals.protein += (meal.protein || 0) * multiplier;
      totals.carbs += (meal.carbs || 0) * multiplier;
      totals.fat += (meal.fat || 0) * multiplier;
    });

    return totals;
  }

  // Get nutrition by meal type
  async getTodayNutritionByMealType() {
    const todayMeals = await this.getTodayMeals();
    const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];
    
    const nutritionByType = {};
    
    mealTypes.forEach(type => {
      const typeMeals = todayMeals.filter(meal => meal.type === type);
      const totals = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        meals: typeMeals.length,
      };

      typeMeals.forEach(meal => {
        const multiplier = meal.servings || 1;
        totals.calories += (meal.calories || 0) * multiplier;
        totals.protein += (meal.protein || 0) * multiplier;
        totals.carbs += (meal.carbs || 0) * multiplier;
        totals.fat += (meal.fat || 0) * multiplier;
      });

      nutritionByType[type] = totals;
    });

    return nutritionByType;
  }

  // Get recent foods
  async getRecentFoods() {
    return await StorageService.getRecentFoods();
  }

  // Get favorite foods
  async getFavoriteFoods() {
    return await StorageService.getFavoriteFoods();
  }

  // Add food to favorites
  async addToFavorites(foodName) {
    const food = this.getFoodByName(foodName);
    if (food) {
      return await StorageService.addFavoriteFood(food);
    }
    return false;
  }

  // Remove food from favorites
  async removeFromFavorites(foodName) {
    return await StorageService.removeFavoriteFood(foodName);
  }

  // Check if food is favorite
  async isFavorite(foodName) {
    return await StorageService.isFavoriteFood(foodName);
  }

  // Create meal from barcode (mock implementation)
  async createMealFromBarcode(barcode, servings = 1) {
    // Mock barcode lookup - in real app, would use barcode API
    const mockBarcodeDatabase = {
      '1234567890123': { name: 'Apple', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
      '2345678901234': { name: 'Greek Yogurt', calories: 100, protein: 17, carbs: 6, fat: 0.7 },
      '3456789012345': { name: 'Brown Rice', calories: 216, protein: 5, carbs: 45, fat: 1.8 },
    };

    const foodData = mockBarcodeDatabase[barcode];
    if (foodData) {
      return await this.addMeal({
        foodName: foodData.name,
        calories: foodData.calories * servings,
        protein: foodData.protein * servings,
        carbs: foodData.carbs * servings,
        fat: foodData.fat * servings,
        servings: servings,
        barcode: barcode,
      });
    }
    
    return false;
  }

  // Get weekly nutrition summary
  async getWeeklyNutritionSummary() {
    const today = new Date();
    const weekData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      
      const meals = await StorageService.getMealsByDate(dateString);
      const totals = {
        date: dateString,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        meals: meals.length,
      };

      meals.forEach(meal => {
        const multiplier = meal.servings || 1;
        totals.calories += (meal.calories || 0) * multiplier;
        totals.protein += (meal.protein || 0) * multiplier;
        totals.carbs += (meal.carbs || 0) * multiplier;
        totals.fat += (meal.fat || 0) * multiplier;
      });

      weekData.push(totals);
    }

    return weekData;
  }

  // Get meal suggestions based on time and preferences
  async getMealSuggestions(mealType) {
    const recentFoods = await this.getRecentFoods();
    const favoriteFoods = await this.getFavoriteFoods();
    
    // Combine recent and favorite foods, prioritizing favorites
    const suggestions = [...favoriteFoods, ...recentFoods];
    
    // Filter by meal type appropriateness (simple logic)
    const appropriateFoods = suggestions.filter(food => {
      switch (mealType) {
        case 'breakfast':
          return ['oatmeal', 'eggs', 'milk', 'bread', 'yogurt'].some(keyword => 
            food.name.toLowerCase().includes(keyword)
          );
        case 'lunch':
        case 'dinner':
          return ['chicken', 'salmon', 'rice', 'vegetable', 'salad'].some(keyword => 
            food.name.toLowerCase().includes(keyword)
          );
        case 'snack':
          return ['yogurt', 'apple', 'banana', 'almonds', 'cheese'].some(keyword => 
            food.name.toLowerCase().includes(keyword)
          );
        default:
          return true;
      }
    });

    // Return top 5 suggestions
    return appropriateFoods.slice(0, 5);
  }
}

export default new MealService();
