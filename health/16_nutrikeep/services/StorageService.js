import AsyncStorage from '@react-native-async-storage/async-storage';

class StorageService {
  constructor() {
    this.keys = {
      USER_PROFILE: 'user_profile',
      MEALS: 'meals',
      WATER_INTAKE: 'water_intake',
      PROGRESS_DATA: 'progress_data',
      DAILY_GOALS: 'daily_goals',
      RECENT_FOODS: 'recent_foods',
      FAVORITE_FOODS: 'favorite_foods',
    };
  }

  // Generic storage methods
  async storeData(key, data) {
    try {
      const jsonData = JSON.stringify(data);
      await AsyncStorage.setItem(key, jsonData);
      return true;
    } catch (error) {
      console.error(`Error storing data for key ${key}:`, error);
      return false;
    }
  }

  async getData(key) {
    try {
      const jsonData = await AsyncStorage.getItem(key);
      return jsonData ? JSON.parse(jsonData) : null;
    } catch (error) {
      console.error(`Error getting data for key ${key}:`, error);
      return null;
    }
  }

  async removeData(key) {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing data for key ${key}:`, error);
      return false;
    }
  }

  async clearAllData() {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing all data:', error);
      return false;
    }
  }

  // User Profile CRUD
  async storeUserProfile(profile) {
    return this.storeData(this.keys.USER_PROFILE, profile);
  }

  async getUserProfile() {
    return this.getData(this.keys.USER_PROFILE);
  }

  async updateUserProfile(updates) {
    const currentProfile = await this.getUserProfile() || {};
    const updatedProfile = { ...currentProfile, ...updates };
    return this.storeUserProfile(updatedProfile);
  }

  // Meals CRUD
  async storeMeals(meals) {
    return this.storeData(this.keys.MEALS, meals);
  }

  async getMeals() {
    const meals = await this.getData(this.keys.MEALS);
    return meals || [];
  }

  async addMeal(meal) {
    const meals = await this.getMeals();
    const newMeal = {
      ...meal,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    meals.push(newMeal);
    return this.storeMeals(meals);
  }

  async updateMeal(mealId, updates) {
    const meals = await this.getMeals();
    const index = meals.findIndex(meal => meal.id === mealId);
    if (index !== -1) {
      meals[index] = { ...meals[index], ...updates, updatedAt: new Date().toISOString() };
      return this.storeMeals(meals);
    }
    return false;
  }

  async deleteMeal(mealId) {
    const meals = await this.getMeals();
    const filteredMeals = meals.filter(meal => meal.id !== mealId);
    return this.storeMeals(filteredMeals);
  }

  async getMealsByDate(date) {
    const meals = await this.getMeals();
    return meals.filter(meal => meal.date === date);
  }

  // Water Intake CRUD
  async storeWaterIntake(waterData) {
    return this.storeData(this.keys.WATER_INTAKE, waterData);
  }

  async getWaterIntake() {
    return this.getData(this.keys.WATER_INTAKE) || {};
  }

  async addWaterIntake(date, amount) {
    const waterData = await this.getWaterIntake();
    if (!waterData || typeof waterData !== 'object') {
      return this.storeWaterIntake({});
    }
    if (!waterData[date]) {
      waterData[date] = { glasses: 0, goal: 8, lastUpdated: new Date().toISOString() };
    }
    waterData[date].glasses += amount;
    waterData[date].lastUpdated = new Date().toISOString();
    return this.storeWaterIntake(waterData);
  }

  async setWaterGoal(date, goal) {
    const waterData = await this.getWaterIntake();
    if (!waterData || typeof waterData !== 'object') {
      return this.storeWaterIntake({});
    }
    if (!waterData[date]) {
      waterData[date] = { glasses: 0, goal: goal, lastUpdated: new Date().toISOString() };
    } else {
      waterData[date].goal = goal;
      waterData[date].lastUpdated = new Date().toISOString();
    }
    return this.storeWaterIntake(waterData);
  }

  async getWaterIntakeByDate(date) {
    const waterData = await this.getWaterIntake();
    if (!waterData || typeof waterData !== 'object') {
      return { glasses: 0, goal: 8, lastUpdated: new Date().toISOString() };
    }
    return waterData[date] || { glasses: 0, goal: 8, lastUpdated: new Date().toISOString() };
  }

  // Progress Data CRUD
  async storeProgressData(progressData) {
    return this.storeData(this.keys.PROGRESS_DATA, progressData);
  }

  async getProgressData() {
    return this.getData(this.keys.PROGRESS_DATA) || {};
  }

  async addProgressEntry(date, entry) {
    const progressData = await this.getProgressData();
    if (!progressData[date]) {
      progressData[date] = [];
    }
    progressData[date].push({
      ...entry,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    });
    return this.storeProgressData(progressData);
  }

  async updateProgressEntry(date, entryId, updates) {
    const progressData = await this.getProgressData();
    if (progressData[date]) {
      const index = progressData[date].findIndex(entry => entry.id === entryId);
      if (index !== -1) {
        progressData[date][index] = { ...progressData[date][index], ...updates };
        return this.storeProgressData(progressData);
      }
    }
    return false;
  }

  async deleteProgressEntry(date, entryId) {
    const progressData = await this.getProgressData();
    if (progressData[date]) {
      progressData[date] = progressData[date].filter(entry => entry.id !== entryId);
      return this.storeProgressData(progressData);
    }
    return false;
  }

  // Daily Goals CRUD
  async storeDailyGoals(goals) {
    return this.storeData(this.keys.DAILY_GOALS, goals);
  }

  async getDailyGoals() {
    return this.getData(this.keys.DAILY_GOALS) || {
      calories: 2000,
      protein: 50,
      carbs: 250,
      fat: 65,
      water: 8,
    };
  }

  async updateDailyGoals(goals) {
    return this.storeDailyGoals(goals);
  }

  // Recent Foods CRUD
  async storeRecentFoods(foods) {
    return this.storeData(this.keys.RECENT_FOODS, foods);
  }

  async getRecentFoods() {
    return this.getData(this.keys.RECENT_FOODS) || [];
  }

  async addRecentFood(food) {
    const recentFoods = await this.getRecentFoods();
    const existingIndex = recentFoods.findIndex(f => f.name === food.name);
    
    if (existingIndex !== -1) {
      recentFoods.splice(existingIndex, 1);
    }
    
    recentFoods.unshift({
      ...food,
      lastUsed: new Date().toISOString(),
    });
    
    // Keep only the 20 most recent foods
    const trimmedFoods = recentFoods.slice(0, 20);
    return this.storeRecentFoods(trimmedFoods);
  }

  // Favorite Foods CRUD
  async storeFavoriteFoods(foods) {
    return this.storeData(this.keys.FAVORITE_FOODS, foods);
  }

  async getFavoriteFoods() {
    return this.getData(this.keys.FAVORITE_FOODS) || [];
  }

  async addFavoriteFood(food) {
    const favoriteFoods = await this.getFavoriteFoods();
    const exists = favoriteFoods.some(f => f.name === food.name);
    
    if (!exists) {
      favoriteFoods.push({
        ...food,
        addedAt: new Date().toISOString(),
      });
      return this.storeFavoriteFoods(favoriteFoods);
    }
    return true;
  }

  async removeFavoriteFood(foodName) {
    const favoriteFoods = await this.getFavoriteFoods();
    const filteredFoods = favoriteFoods.filter(f => f.name !== foodName);
    return this.storeFavoriteFoods(filteredFoods);
  }

  async isFavoriteFood(foodName) {
    const favoriteFoods = await this.getFavoriteFoods();
    return favoriteFoods.some(f => f.name === foodName);
  }

  // Utility methods
  async getTodayDateString() {
    return new Date().toISOString().split('T')[0];
  }

  async exportData() {
    const allData = {
      userProfile: await this.getUserProfile(),
      meals: await this.getMeals(),
      waterIntake: await this.getWaterIntake(),
      progressData: await this.getProgressData(),
      dailyGoals: await this.getDailyGoals(),
      recentFoods: await this.getRecentFoods(),
      favoriteFoods: await this.getFavoriteFoods(),
      exportedAt: new Date().toISOString(),
    };
    return allData;
  }

  async importData(data) {
    try {
      await this.storeUserProfile(data.userProfile || {});
      await this.storeMeals(data.meals || []);
      await this.storeWaterIntake(data.waterIntake || {});
      await this.storeProgressData(data.progressData || {});
      await this.storeDailyGoals(data.dailyGoals || {});
      await this.storeRecentFoods(data.recentFoods || []);
      await this.storeFavoriteFoods(data.favoriteFoods || []);
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }
}

export default new StorageService();
