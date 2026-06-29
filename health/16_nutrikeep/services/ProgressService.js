import StorageService from './StorageService';

class ProgressService {
  // Add weight entry
  async addWeightEntry(weight, date = null) {
    const entryDate = date || await StorageService.getTodayDateString();
    const entry = {
      type: 'weight',
      value: weight,
      unit: 'lbs',
      date: entryDate,
    };
    return await StorageService.addProgressEntry(entryDate, entry);
  }

  // Add measurement entry
  async addMeasurementEntry(measurements, date = null) {
    const entryDate = date || await StorageService.getTodayDateString();
    const entry = {
      type: 'measurements',
      measurements: measurements, // { chest, waist, hips, arms, thighs }
      date: entryDate,
    };
    return await StorageService.addProgressEntry(entryDate, entry);
  }

  // Add photo entry
  async addPhotoEntry(photoUri, date = null) {
    const entryDate = date || await StorageService.getTodayDateString();
    const entry = {
      type: 'photo',
      photoUri: photoUri,
      date: entryDate,
    };
    return await StorageService.addProgressEntry(entryDate, entry);
  }

  // Get weight history
  async getWeightHistory(days = 30) {
    const progressData = await StorageService.getProgressData();
    const weightEntries = [];

    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];

      if (progressData[dateString]) {
        const weightEntry = progressData[dateString].find(entry => entry.type === 'weight');
        if (weightEntry) {
          weightEntries.push({
            date: dateString,
            weight: weightEntry.value,
            dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
          });
        }
      }
    }

    return weightEntries;
  }

  // Get measurement history
  async getMeasurementHistory(days = 30) {
    const progressData = await StorageService.getProgressData();
    const measurementEntries = [];

    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];

      if (progressData[dateString]) {
        const measurementEntry = progressData[dateString].find(entry => entry.type === 'measurements');
        if (measurementEntry) {
          measurementEntries.push({
            date: dateString,
            measurements: measurementEntry.measurements,
            dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
          });
        }
      }
    }

    return measurementEntries;
  }

  // Get photo history
  async getPhotoHistory(days = 30) {
    const progressData = await StorageService.getProgressData();
    const photoEntries = [];

    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];

      if (progressData[dateString]) {
        const photoEntry = progressData[dateString].find(entry => entry.type === 'photo');
        if (photoEntry) {
          photoEntries.push({
            date: dateString,
            photoUri: photoEntry.photoUri,
            dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
          });
        }
      }
    }

    return photoEntries;
  }

  // Calculate weight change
  async calculateWeightChange(days = 7) {
    const weightHistory = await this.getWeightHistory(days);
    
    if (weightHistory.length < 2) {
      return { change: 0, trend: 'stable' };
    }

    const latestWeight = weightHistory[weightHistory.length - 1].weight;
    const previousWeight = weightHistory[0].weight;
    const change = latestWeight - previousWeight;

    let trend;
    if (change > 0.5) {
      trend = 'increasing';
    } else if (change < -0.5) {
      trend = 'decreasing';
    } else {
      trend = 'stable';
    }

    return { change, trend };
  }

  // Get progress summary
  async getProgressSummary() {
    const weightChange = await this.calculateWeightChange(7);
    const weightHistory = await this.getWeightHistory(30);
    const measurementHistory = await this.getMeasurementHistory(30);
    const photoHistory = await this.getPhotoHistory(30);

    return {
      weeklyWeightChange: weightChange,
      totalWeightEntries: weightHistory.length,
      totalMeasurementEntries: measurementHistory.length,
      totalPhotoEntries: photoHistory.length,
      latestWeight: weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].weight : null,
      latestMeasurements: measurementHistory.length > 0 ? measurementHistory[measurementHistory.length - 1].measurements : null,
      latestPhoto: photoHistory.length > 0 ? photoHistory[photoHistory.length - 1].photoUri : null,
    };
  }

  // Update progress entry
  async updateProgressEntry(date, entryId, updates) {
    return await StorageService.updateProgressEntry(date, entryId, updates);
  }

  // Delete progress entry
  async deleteProgressEntry(date, entryId) {
    return await StorageService.deleteProgressEntry(date, entryId);
  }

  // Get progress for charts
  async getChartData(type = 'weight', days = 30) {
    switch (type) {
      case 'weight':
        return await this.getWeightHistory(days);
      case 'measurements':
        return await this.getMeasurementHistory(days);
      case 'calories':
        return await this.getCalorieProgress(days);
      default:
        return [];
    }
  }

  // Get calorie progress
  async getCalorieProgress(days = 30) {
    const progressData = await StorageService.getProgressData();
    const calorieEntries = [];

    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];

      if (progressData[dateString]) {
        // Calculate calories from meals for this date
        const meals = await StorageService.getMealsByDate(dateString);
        let totalCalories = 0;

        meals.forEach(meal => {
          const multiplier = meal.servings || 1;
          totalCalories += (meal.calories || 0) * multiplier;
        });

        calorieEntries.push({
          date: dateString,
          calories: totalCalories,
          dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        });
      }
    }

    return calorieEntries;
  }

  // Set progress goals
  async setProgressGoals(goals) {
    const currentGoals = await StorageService.getDailyGoals();
    const updatedGoals = { ...currentGoals, ...goals };
    return await StorageService.updateDailyGoals(updatedGoals);
  }

  // Get progress goals
  async getProgressGoals() {
    return await StorageService.getDailyGoals();
  }

  // Check if goal achieved
  async checkGoalAchievement(goalType) {
    const goals = await this.getProgressGoals();
    const today = await StorageService.getTodayDateString();

    switch (goalType) {
      case 'weight': {
        const weightHistory = await this.getWeightHistory(7);
        if (weightHistory.length >= 2) {
          const latestWeight = weightHistory[weightHistory.length - 1].weight;
          const targetWeight = goals.targetWeight;
          return targetWeight ? Math.abs(latestWeight - targetWeight) <= 2 : false;
        }
        return false;
      }
      case 'calories': {
        const meals = await StorageService.getMealsByDate(today);
        let totalCalories = 0;
        meals.forEach(meal => {
          const multiplier = meal.servings || 1;
          totalCalories += (meal.calories || 0) * multiplier;
        });
        return totalCalories <= goals.calories;
      }
      case 'water': {
        const waterData = await StorageService.getWaterIntakeByDate(today);
        return waterData.glasses >= goals.water;
      }
      default:
        return false;
    }
  }

  // Get achievements
  async getAchievements() {
    const summary = await this.getProgressSummary();
    const achievements = [];

    // Weight tracking achievements
    if (summary.totalWeightEntries >= 7) {
      achievements.push({
        id: 'week_tracker',
        name: 'Week Tracker',
        description: 'Logged weight for 7 days',
        icon: 'trending-up',
        earned: true,
      });
    }

    if (summary.totalWeightEntries >= 30) {
      achievements.push({
        id: 'month_tracker',
        name: 'Month Tracker',
        description: 'Logged weight for 30 days',
        icon: 'calendar-month',
        earned: true,
      });
    }

    // Photo achievements
    if (summary.totalPhotoEntries >= 4) {
      achievements.push({
        id: 'progress_photos',
        name: 'Progress Photos',
        description: 'Took 4 progress photos',
        icon: 'photo-camera',
        earned: true,
      });
    }

    // Goal achievements
    const weightGoalAchieved = await this.checkGoalAchievement('weight');
    if (weightGoalAchieved) {
      achievements.push({
        id: 'goal_crusher',
        name: 'Goal Crusher',
        description: 'Reached weight goal',
        icon: 'emoji-events',
        earned: true,
      });
    }

    return achievements;
  }
}

export default new ProgressService();
