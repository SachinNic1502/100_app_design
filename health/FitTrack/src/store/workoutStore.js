import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useWorkoutStore = create(
  persist(
    (set, get) => ({
  // Workout State
  isActive: false,
  isPaused: false,
  currentWorkout: null,
  currentExercise: null,
  currentSet: 0,
  currentReps: 0,
  currentWeight: 0,
  restTimer: 0,
  
  // User Stats
  totalWorkouts: 1,
  totalExercises: 2,
  totalSets: 6,
  totalVolume: 0, // in kg
  currentStreak: 1,
  longestStreak: 1,
  
  // Workouts History
  workouts: [
    {
      id: '1',
      name: 'Morning Workout',
      date: new Date().toISOString(),
      duration: 45,
      exercises: [
        {
          id: '1',
          name: 'Push-ups',
          sets: [
            { reps: 15, weight: 0, completed: true },
            { reps: 12, weight: 0, completed: true },
            { reps: 10, weight: 0, completed: true }
          ]
        },
        {
          id: '2',
          name: 'Squats',
          sets: [
            { reps: 20, weight: 0, completed: true },
            { reps: 18, weight: 0, completed: true },
            { reps: 15, weight: 0, completed: true }
          ]
        }
      ]
    }
  ],
  favorites: ['1'],
  
  // Personal Records
  personalRecords: {
    'Push-ups': { reps: 15, weight: 0, date: new Date().toISOString() },
    'Squats': { reps: 20, weight: 0, date: new Date().toISOString() },
  },
  
  // Settings
  restTimeDefault: 60,
  soundEnabled: true,
  
  // Actions
  startWorkout: (workoutData) => {
    set({
      isActive: true,
      isPaused: false,
      currentWorkout: workoutData,
      currentExercise: workoutData.exercises[0] || null,
      currentSet: 1,
      currentReps: 0,
      currentWeight: 0,
      restTimer: 0,
    });
  },
  
  pauseWorkout: () => set({ isPaused: true }),
  resumeWorkout: () => set({ isPaused: false }),
  
  stopWorkout: () => {
    const { currentWorkout, currentExercise, currentSet } = get();
    
    if (currentExercise && currentSet > 0) {
      const workout = {
        id: Date.now(),
        date: new Date().toISOString(),
        name: currentWorkout?.name || 'Quick Workout',
        exercises: currentWorkout?.exercises?.length || 1,
        sets: currentSet,
        duration: 0, // Would be calculated
        completed: true,
      };
      
      set(state => ({
        workouts: [workout, ...state.workouts],
        totalWorkouts: state.totalWorkouts + 1,
        currentStreak: state.currentStreak + 1,
        longestStreak: Math.max(state.longestStreak, state.currentStreak + 1),
      }));
    }
    
    set({
      isActive: false,
      isPaused: false,
      currentWorkout: null,
      currentExercise: null,
      currentSet: 0,
      currentReps: 0,
      currentWeight: 0,
      restTimer: 0,
    });
  },
  
  completeSet: (reps, weight) => {
    const { currentExercise, currentSet, personalRecords } = get();
    
    // Update personal record if applicable
    if (currentExercise && weight > 0) {
      const exerciseName = currentExercise.name;
      const currentPR = personalRecords[exerciseName] || 0;
      if (weight > currentPR) {
        set(state => ({
          personalRecords: {
            ...state.personalRecords,
            [exerciseName]: weight,
          },
        }));
      }
    }
    
    set({
      currentSet: currentSet + 1,
      currentReps: 0,
      currentWeight: 0,
      restTimer: get().restTimeDefault,
    });
  },
  
  nextExercise: () => {
    const { currentWorkout, currentExercise } = get();
    if (!currentWorkout || !currentExercise) return;
    
    const exercises = currentWorkout.exercises;
    const currentIndex = exercises.findIndex(e => e.id === currentExercise.id);
    const nextExercise = exercises[currentIndex + 1];
    
    if (nextExercise) {
      set({
        currentExercise: nextExercise,
        currentSet: 1,
        currentReps: 0,
        currentWeight: 0,
      });
    } else {
      get().stopWorkout();
    }
  },
  
  updateRestTimer: () => {
    const { restTimer, isActive, isPaused } = get();
    if (isActive && !isPaused && restTimer > 0) {
      set({ restTimer: restTimer - 1 });
    }
  },
  
  setRestTime: (seconds) => set({ restTimeDefault: seconds }),
  
  toggleFavorite: (workoutId) => {
    set(state => ({
      favorites: state.favorites.includes(workoutId)
        ? state.favorites.filter(id => id !== workoutId)
        : [...state.favorites, workoutId],
    }));
  },
  
  // Stats
  getWeeklyStats: () => {
    const { workouts } = get();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weeklyWorkouts = workouts.filter(
      w => new Date(w.date) >= oneWeekAgo
    );
    
    return {
      workouts: weeklyWorkouts.length,
      exercises: weeklyWorkouts.reduce((total, w) => total + w.exercises, 0),
      sets: weeklyWorkouts.reduce((total, w) => total + w.sets, 0),
    };
  },
  
  getMonthlyStats: () => {
    const { workouts, personalRecords } = get();
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    
    const monthlyWorkouts = workouts.filter(
      w => new Date(w.date) >= oneMonthAgo
    );
    
    return {
      workouts: monthlyWorkouts.length,
      totalPRs: Object.keys(personalRecords).length,
      streak: get().currentStreak,
    };
  },
}),
{
  name: 'fittrack-storage',
  storage: createJSONStorage(() => AsyncStorage),
})
);
