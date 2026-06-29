import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useEyeStore = create(
  persist(
    (set, get) => ({
      // User Profile
      profile: {
        name: '',
        wearsGlasses: false,
        wearsContacts: false,
        screenTimeLimit: 60, // minutes
        reminderInterval: 20, // minutes
        breakDuration: 20, // seconds
      },

      // Eye Health Data
      eyeHealth: {
        dailyScreenTime: 0,
        totalBreaks: 0,
        exercisesCompleted: 0,
        streakDays: 0,
        lastExerciseDate: null,
      },

      // Break Reminders
      breakHistory: [],
      currentBreak: null,

      // Eye Exercises
      exercises: [
        {
          id: '1',
          name: '20-20-20 Rule',
          description: 'Every 20 minutes, look at something 20 feet away for 20 seconds',
          duration: 20,
          icon: 'twenty',
        },
        {
          id: '2',
          name: 'Eye Rolling',
          description: 'Roll your eyes in a circular motion',
          duration: 30,
          icon: 'eye',
        },
        {
          id: '3',
          name: 'Blink Rapidly',
          description: 'Blink rapidly for 20 seconds to moisten eyes',
          duration: 20,
          icon: 'blink',
        },
        {
          id: '4',
          name: 'Focus Shift',
          description: 'Shift focus between near and far objects',
          duration: 30,
          icon: 'focus',
        },
        {
          id: '5',
          name: 'Palming',
          description: 'Rub palms together and cover eyes',
          duration: 60,
          icon: 'rest',
        },
      ],

      exerciseHistory: [],

      // Settings
      settings: {
        notifications: true,
        soundEnabled: true,
        vibrationEnabled: true,
        autoStartTimer: false,
        darkMode: false,
        showTips: true,
      },

      // Actions
      updateProfile: (profileData) => set((state) => ({
        profile: { ...state.profile, ...profileData }
      })),

      updateEyeHealth: (healthData) => set((state) => ({
        eyeHealth: { ...state.eyeHealth, ...healthData }
      })),

      addBreak: (breakData) => set((state) => ({
        breakHistory: [...state.breakHistory, {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          ...breakData,
        }],
        eyeHealth: {
          ...state.eyeHealth,
          totalBreaks: state.eyeHealth.totalBreaks + 1,
        },
      })),

      startBreak: (breakData) => set({
        currentBreak: {
          id: Date.now().toString(),
          startTime: new Date().toISOString(),
          ...breakData,
        },
      }),

      completeBreak: () => set((state) => {
        if (!state.currentBreak) return state;
        
        const completedBreak = {
          ...state.currentBreak,
          endTime: new Date().toISOString(),
          completed: true,
        };

        return {
          breakHistory: [...state.breakHistory, completedBreak],
          eyeHealth: {
            ...state.eyeHealth,
            totalBreaks: state.eyeHealth.totalBreaks + 1,
          },
          currentBreak: null,
        };
      }),

      cancelBreak: () => set({
        currentBreak: null,
      }),

      addExercise: (exerciseData) => set((state) => ({
        exerciseHistory: [...state.exerciseHistory, {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          ...exerciseData,
        }],
        eyeHealth: {
          ...state.eyeHealth,
          exercisesCompleted: state.eyeHealth.exercisesCompleted + 1,
        },
      })),

      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      updateStreak: () => set((state) => {
        const today = new Date().toDateString();
        const lastExercise = state.eyeHealth.lastExerciseDate;
        
        if (lastExercise === today) {
          return state; // Already counted today
        }
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastExercise === yesterday.toDateString()) {
          // Continue streak
          return {
            eyeHealth: {
              ...state.eyeHealth,
              streakDays: state.eyeHealth.streakDays + 1,
              lastExerciseDate: today,
            },
          };
        }
        
        // Reset or start new streak
        return {
          eyeHealth: {
            ...state.eyeHealth,
            streakDays: 1,
            lastExerciseDate: today,
          },
        };
      }),

      // Getters
      getTodayBreaks: () => {
        const { breakHistory } = get();
        const today = new Date().toDateString();
        return breakHistory.filter(b => 
          new Date(b.timestamp).toDateString() === today
        ).length;
      },

      getTodayScreenTime: () => {
        const { eyeHealth } = get();
        return eyeHealth.dailyScreenTime;
      },

      getWeeklyStats: () => {
        const { breakHistory, exerciseHistory } = get();
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        
        const weeklyBreaks = breakHistory.filter(b => 
          new Date(b.timestamp) >= weekAgo
        ).length;
        
        const weeklyExercises = exerciseHistory.filter(e => 
          new Date(e.timestamp) >= weekAgo
        ).length;
        
        return {
          breaks: weeklyBreaks,
          exercises: weeklyExercises,
        };
      },

      getExerciseProgress: (exerciseId) => {
        const { exerciseHistory } = get();
        const exerciseCount = exerciseHistory.filter(e => e.exerciseId === exerciseId).length;
        return exerciseCount;
      },

      // Clear data
      resetData: () => set({
        breakHistory: [],
        exerciseHistory: [],
        currentBreak: null,
        eyeHealth: {
          dailyScreenTime: 0,
          totalBreaks: 0,
          exercisesCompleted: 0,
          streakDays: 0,
          lastExerciseDate: null,
        },
      }),
    }),
    {
      name: 'eyecare-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
