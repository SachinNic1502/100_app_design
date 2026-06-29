import StorageService from './StorageService';

class WaterService {
  // Add water intake
  async addWater(amount = 1) {
    const today = await StorageService.getTodayDateString();
    return await StorageService.addWaterIntake(today, amount);
  }

  // Get today's water intake
  async getTodayWaterIntake() {
    const today = await StorageService.getTodayDateString();
    return await StorageService.getWaterIntakeByDate(today);
  }

  // Set water goal
  async setWaterGoal(goal) {
    const today = await StorageService.getTodayDateString();
    return await StorageService.setWaterGoal(today, goal);
  }

  // Get water goal
  async getWaterGoal() {
    const todayWater = await this.getTodayWaterIntake();
    return todayWater.goal;
  }

  // Get water percentage
  async getWaterPercentage() {
    const todayWater = await this.getTodayWaterIntake();
    return Math.min((todayWater.glasses / todayWater.goal) * 100, 100);
  }

  // Reset water intake (for new day)
  async resetWaterIntake() {
    const today = await StorageService.getTodayDateString();
    const waterData = await StorageService.getWaterIntake();
    
    if (waterData[today]) {
      waterData[today].glasses = 0;
      waterData[today].lastUpdated = new Date().toISOString();
      return await StorageService.storeWaterIntake(waterData);
    }
    
    return true;
  }

  // Get weekly water history
  async getWeeklyWaterHistory() {
    const waterData = await StorageService.getWaterIntake();
    const weekData = [];
    
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      
      const dayData = waterData[dateString] || { glasses: 0, goal: 8 };
      
      weekData.push({
        date: dateString,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        glasses: dayData.glasses,
        goal: dayData.goal,
        percentage: Math.min((dayData.glasses / dayData.goal) * 100, 100),
        achieved: dayData.glasses >= dayData.goal,
      });
    }

    return weekData;
  }

  // Get water streak (consecutive days meeting goal)
  async getWaterStreak() {
    const weekHistory = await this.getWeeklyWaterHistory();
    let streak = 0;
    
    // Start from today and count backwards
    for (let i = weekHistory.length - 1; i >= 0; i--) {
      if (weekHistory[i].achieved) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  // Get monthly water summary
  async getMonthlyWaterSummary() {
    const waterData = await StorageService.getWaterIntake();
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    let totalGlasses = 0;
    let daysWithGoal = 0;
    let totalDays = 0;

    Object.keys(waterData).forEach(dateString => {
      const date = new Date(dateString);
      if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
        const dayData = waterData[dateString];
        totalGlasses += dayData.glasses;
        totalDays++;
        if (dayData.glasses >= dayData.goal) {
          daysWithGoal++;
        }
      }
    });

    return {
      totalGlasses,
      totalDays,
      daysWithGoal,
      successRate: totalDays > 0 ? (daysWithGoal / totalDays) * 100 : 0,
      averageDaily: totalDays > 0 ? totalGlasses / totalDays : 0,
    };
  }

  // Get water recommendations
  async getWaterRecommendations() {
    const userProfile = await StorageService.getUserProfile();
    const todayWater = await this.getTodayWaterIntake();
    
    let recommendation = '';
    let targetGoal = 8; // default goal
    
    // Adjust goal based on user profile
    if (userProfile) {
      const { weight, activityLevel } = userProfile;
      
      if (weight) {
        // Basic calculation: 0.5 oz per pound of body weight, converted to glasses (8oz per glass)
        targetGoal = Math.ceil((weight * 0.5) / 8);
      }
      
      if (activityLevel === 'high') {
        targetGoal += 2;
      } else if (activityLevel === 'low') {
        targetGoal = Math.max(targetGoal - 1, 6);
      }
    }

    // Generate recommendation based on current intake
    const remaining = targetGoal - todayWater.glasses;
    
    if (remaining <= 0) {
      recommendation = "Great job! You've reached your water goal for today!";
    } else if (remaining <= 2) {
      recommendation = `Almost there! Just ${remaining} more glass${remaining > 1 ? 'es' : ''} to reach your goal.`;
    } else if (remaining <= 4) {
      recommendation = `You're doing well! ${remaining} more glasses to go. Try having one with your next meal.`;
    } else {
      recommendation = `Time to hydrate! You need ${remaining} more glasses today. Set reminders to stay on track.`;
    }

    return {
      recommendation,
      targetGoal,
      currentIntake: todayWater.glasses,
      remaining,
      percentage: Math.min((todayWater.glasses / targetGoal) * 100, 100),
    };
  }

  // Check if water goal achieved
  async isGoalAchieved() {
    const todayWater = await this.getTodayWaterIntake();
    return todayWater.glasses >= todayWater.goal;
  }

  // Get water intake by time of day
  async getWaterIntakeByTime() {
    const waterData = await StorageService.getWaterIntake();
    const today = await StorageService.getTodayDateString();
    
    // This would require storing timestamps for each glass addition
    // For now, return current total
    const todayWater = waterData[today] || { glasses: 0, goal: 8 };
    
    return {
      morning: Math.floor(todayWater.glasses * 0.3), // Mock data
      afternoon: Math.floor(todayWater.glasses * 0.5),
      evening: Math.floor(todayWater.glasses * 0.2),
      total: todayWater.glasses,
    };
  }

  // Set water reminder
  async setWaterReminder(time, enabled = true) {
    const userProfile = await StorageService.getUserProfile() || {};
    const reminders = userProfile.waterReminders || [];
    
    if (enabled) {
      if (!reminders.includes(time)) {
        reminders.push(time);
      }
    } else {
      const index = reminders.indexOf(time);
      if (index > -1) {
        reminders.splice(index, 1);
      }
    }

    return await StorageService.updateUserProfile({ waterReminders: reminders });
  }

  // Get water reminders
  async getWaterReminders() {
    const userProfile = await StorageService.getUserProfile();
    return userProfile?.waterReminders || [];
  }

  // Calculate hydration score (0-100)
  async getHydrationScore() {
    const todayWater = await this.getTodayWaterIntake();
    const weeklyHistory = await this.getWeeklyWaterHistory();
    
    let score = 0;
    
    // Today's progress (40% of score)
    score += (todayWater.glasses / todayWater.goal) * 40;
    
    // Weekly consistency (30% of score)
    const achievedDays = weeklyHistory.filter(day => day.achieved).length;
    score += (achievedDays / 7) * 30;
    
    // Streak bonus (30% of score)
    const streak = await this.getWaterStreak();
    score += Math.min((streak / 7) * 30, 30);
    
    return Math.min(Math.round(score), 100);
  }

  // Get water intake statistics
  async getWaterStatistics() {
    const weeklyHistory = await this.getWeeklyWaterHistory();
    const monthlySummary = await this.getMonthlyWaterSummary();
    const streak = await this.getWaterStreak();
    const hydrationScore = await this.getHydrationScore();
    
    return {
      weeklyHistory,
      monthlySummary,
      currentStreak: streak,
      hydrationScore,
      todayIntake: await this.getTodayWaterIntake(),
      weeklyAverage: weeklyHistory.reduce((sum, day) => sum + day.glasses, 0) / weeklyHistory.length,
      bestDay: weeklyHistory.reduce((best, day) => day.glasses > (best?.glasses || 0) ? day : best, null),
    };
  }
}

export default new WaterService();
