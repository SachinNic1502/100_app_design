import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// BMI Categories
export const BMI_CATEGORIES = {
  underweight: { min: 0, max: 18.5, label: 'Underweight', color: '#3B82F6' },
  normal: { min: 18.5, max: 25, label: 'Normal Weight', color: '#10B981' },
  overweight: { min: 25, max: 30, label: 'Overweight', color: '#F59E0B' },
  obese: { min: 30, max: 100, label: 'Obese', color: '#EF4444' },
};

// Calculate BMI
export const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
};

// Get BMI category
export const getBMICategory = (bmi) => {
  for (const [key, category] of Object.entries(BMI_CATEGORIES)) {
    if (bmi >= category.min && bmi < category.max) {
      return { ...category, key };
    }
  }
  return BMI_CATEGORIES.obese;
};

// Calculate ideal weight range
export const getIdealWeightRange = (height) => {
  const heightInMeters = height / 100;
  const minWeight = BMI_CATEGORIES.normal.min * heightInMeters * heightInMeters;
  const maxWeight = BMI_CATEGORIES.normal.max * heightInMeters * heightInMeters;
  return { min: Math.round(minWeight), max: Math.round(maxWeight) };
};

export const useWeightStore = create(
  persist(
    (set, get) => ({
      // User Profile
      profile: {
        name: '',
        age: 25,
        gender: 'male',
        height: 170, // cm
        activityLevel: 'moderate',
      },
      
      // Weight Goals
      goal: {
        targetWeight: 70, // kg
        targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), // 90 days from now
        weeklyGoal: 0.5, // kg per week
      },
      
      // Weight Records
      weights: [
        {
          id: '1',
          weight: 75,
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
          note: 'Starting weight',
        },
        {
          id: '2',
          weight: 74.5,
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
          note: 'Good progress',
        },
        {
          id: '3',
          weight: 74.2,
          date: new Date().toISOString(),
          note: 'Today',
        },
      ],
      
      // Actions
      updateProfile: (profile) => set({ profile: { ...get().profile, ...profile } }),
      
      updateGoal: (goal) => set({ goal: { ...get().goal, ...goal } }),
      
      addWeight: (weight, note = '') => {
        const newWeight = {
          id: Date.now().toString(),
          weight: parseFloat(weight),
          date: new Date().toISOString(),
          note,
        };
        set((state) => ({
          weights: [...state.weights, newWeight].sort((a, b) => 
            new Date(b.date) - new Date(a.date)
          ),
        }));
        return newWeight;
      },
      
      deleteWeight: (id) => set((state) => ({
        weights: state.weights.filter(w => w.id !== id),
      })),
      
      updateWeight: (id, updates) => set((state) => ({
        weights: state.weights.map(w => 
          w.id === id ? { ...w, ...updates } : w
        ).sort((a, b) => new Date(b.date) - new Date(a.date)),
      })),
      
      // Getters
      getCurrentWeight: () => {
        const weights = get().weights;
        return weights.length > 0 ? weights[0].weight : 0;
      },
      
      getWeightChange: (days = 7) => {
        const weights = get().weights;
        if (weights.length < 2) return 0;
        
        const now = new Date();
        const cutoffDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
        
        const currentWeight = weights[0].weight;
        const oldWeight = weights.find(w => new Date(w.date) <= cutoffDate)?.weight || currentWeight;
        
        return currentWeight - oldWeight;
      },
      
      getBMI: () => {
        const { profile } = get();
        const currentWeight = get().getCurrentWeight();
        if (!currentWeight || !profile.height) return 0;
        return calculateBMI(currentWeight, profile.height);
      },
      
      getBMICategory: () => {
        const bmi = get().getBMI();
        return getBMICategory(bmi);
      },
      
      getGoalProgress: () => {
        const { goal } = get();
        const currentWeight = get().getCurrentWeight();
        const startWeight = get().weights[get().weights.length - 1]?.weight || currentWeight;
        
        const totalToLose = startWeight - goal.targetWeight;
        const lost = startWeight - currentWeight;
        
        return {
          lost: Math.abs(lost),
          remaining: Math.abs(totalToLose - lost),
          percentage: totalToLose !== 0 ? Math.abs(lost / totalToLose) * 100 : 0,
        };
      },
      
      getWeeklyAverage: () => {
        const weights = get().weights;
        const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        const recentWeights = weights.filter(w => new Date(w.date) >= oneWeekAgo);
        
        if (recentWeights.length === 0) return 0;
        const sum = recentWeights.reduce((acc, w) => acc + w.weight, 0);
        return sum / recentWeights.length;
      },
    }),
    {
      name: 'weight-watch-storage',
    }
  )
);
