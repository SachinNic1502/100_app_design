import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useMindfulnessStore = create(
  persist(
    (set, get) => ({
      // User Profile
      profile: {
        name: '',
        dailyGoal: 10, // minutes
        reminderTime: '09:00',
      },

      // Mindfulness Stats
      stats: {
        totalMinutes: 0,
        sessionsCompleted: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastSessionDate: null,
      },

      // Breathing Exercises
      breathingExercises: [
        {
          id: '1',
          name: 'Box Breathing',
          description: 'Inhale 4s, Hold 4s, Exhale 4s, Hold 4s',
          duration: 16,
          pattern: [4, 4, 4, 4],
          icon: 'boxBreathing',
        },
        {
          id: '2',
          name: '4-7-8 Breathing',
          description: 'Inhale 4s, Hold 7s, Exhale 8s',
          duration: 19,
          pattern: [4, 7, 8],
          icon: 'fourSevenEight',
        },
        {
          id: '3',
          name: 'Equal Breathing',
          description: 'Inhale 5s, Exhale 5s',
          duration: 10,
          pattern: [5, 5],
          icon: 'equalBreathing',
        },
        {
          id: '4',
          name: 'Alternate Nostril',
          description: 'Breathe through alternate nostrils',
          duration: 30,
          pattern: [5, 5, 5, 5],
          icon: 'alternateNostril',
        },
      ],

      breathingHistory: [],

      // Meditation Sessions
      meditations: [
        {
          id: '1',
          name: 'Morning Mindfulness',
          description: 'Start your day with clarity',
          duration: 5,
          type: 'mindfulness',
          icon: 'morning',
        },
        {
          id: '2',
          name: 'Stress Relief',
          description: 'Calm your mind and body',
          duration: 10,
          type: 'mindfulness',
          icon: 'calm',
        },
        {
          id: '3',
          name: 'Loving Kindness',
          description: 'Cultivate compassion',
          duration: 15,
          type: 'lovingKindness',
          icon: 'love',
        },
        {
          id: '4',
          name: 'Body Scan',
          description: 'Relax from head to toe',
          duration: 20,
          type: 'bodyAwareness',
          icon: 'bodyScan',
        },
        {
          id: '5',
          name: 'Sleep Meditation',
          description: 'Drift into peaceful sleep',
          duration: 15,
          type: 'mindfulness',
          icon: 'night',
        },
      ],

      meditationHistory: [],

      // Journal Entries
      journalEntries: [],

      // Settings
      settings: {
        notifications: true,
        soundEnabled: true,
        vibrationEnabled: true,
        darkMode: false,
        showTips: true,
        autoPlayNext: false,
      },

      // Current Session
      currentSession: null,

      // Actions
      updateProfile: (profileData) => set((state) => ({
        profile: { ...state.profile, ...profileData }
      })),

      addBreathingSession: (sessionData) => set((state) => ({
        breathingHistory: [...state.breathingHistory, {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          ...sessionData,
        }],
        stats: {
          ...state.stats,
          sessionsCompleted: state.stats.sessionsCompleted + 1,
          totalMinutes: state.stats.totalMinutes + (sessionData.duration / 60),
        },
      })),

      addMeditationSession: (sessionData) => set((state) => ({
        meditationHistory: [...state.meditationHistory, {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          ...sessionData,
        }],
        stats: {
          ...state.stats,
          sessionsCompleted: state.stats.sessionsCompleted + 1,
          totalMinutes: state.stats.totalMinutes + sessionData.duration,
        },
      })),

      addJournalEntry: (entryData) => set((state) => ({
        journalEntries: [...state.journalEntries, {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          ...entryData,
        }],
      })),

      updateJournalEntry: (entryId, updates) => set((state) => ({
        journalEntries: state.journalEntries.map(entry =>
          entry.id === entryId ? { ...entry, ...updates } : entry
        ),
      })),

      deleteJournalEntry: (entryId) => set((state) => ({
        journalEntries: state.journalEntries.filter(entry => entry.id !== entryId),
      })),

      startSession: (sessionData) => set({
        currentSession: {
          id: Date.now().toString(),
          startTime: new Date().toISOString(),
          ...sessionData,
        },
      }),

      completeSession: () => set((state) => {
        if (!state.currentSession) return state;
        
        const completedSession = {
          ...state.currentSession,
          endTime: new Date().toISOString(),
          completed: true,
        };

        return {
          currentSession: null,
          stats: {
            ...state.stats,
            sessionsCompleted: state.stats.sessionsCompleted + 1,
          },
        };
      }),

      cancelSession: () => set({
        currentSession: null,
      }),

      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      updateStreak: () => set((state) => {
        const today = new Date().toDateString();
        const lastSession = state.stats.lastSessionDate;
        
        if (lastSession === today) {
          return state; // Already counted today
        }
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastSession === yesterday.toDateString()) {
          // Continue streak
          const newStreak = state.stats.currentStreak + 1;
          return {
            stats: {
              ...state.stats,
              currentStreak: newStreak,
              longestStreak: Math.max(newStreak, state.stats.longestStreak),
              lastSessionDate: today,
            },
          };
        }
        
        // Reset or start new streak
        return {
          stats: {
            ...state.stats,
            currentStreak: 1,
            lastSessionDate: today,
          },
        };
      }),

      // Getters
      getTodayMinutes: () => {
        const { meditationHistory, breathingHistory } = get();
        const today = new Date().toDateString();
        
        const meditationMinutes = meditationHistory
          .filter(m => new Date(m.timestamp).toDateString() === today)
          .reduce((sum, m) => sum + m.duration, 0);
        
        const breathingMinutes = breathingHistory
          .filter(b => new Date(b.timestamp).toDateString() === today)
          .reduce((sum, b) => sum + (b.duration / 60), 0);
        
        return meditationMinutes + breathingMinutes;
      },

      getTodaySessions: () => {
        const { meditationHistory, breathingHistory } = get();
        const today = new Date().toDateString();
        
        const meditationCount = meditationHistory.filter(m => 
          new Date(m.timestamp).toDateString() === today
        ).length;
        
        const breathingCount = breathingHistory.filter(b => 
          new Date(b.timestamp).toDateString() === today
        ).length;
        
        return meditationCount + breathingCount;
      },

      getWeeklyStats: () => {
        const { meditationHistory, breathingHistory } = get();
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        
        const weeklyMeditations = meditationHistory.filter(m => 
          new Date(m.timestamp) >= weekAgo
        ).length;
        
        const weeklyBreathing = breathingHistory.filter(b => 
          new Date(b.timestamp) >= weekAgo
        ).length;
        
        return {
          meditations: weeklyMeditations,
          breathing: weeklyBreathing,
          total: weeklyMeditations + weeklyBreathing,
        };
      },

      getMeditationProgress: (meditationId) => {
        const { meditationHistory } = get();
        return meditationHistory.filter(m => m.meditationId === meditationId).length;
      },

      getBreathingProgress: (exerciseId) => {
        const { breathingHistory } = get();
        return breathingHistory.filter(b => b.exerciseId === exerciseId).length;
      },

      // Clear data
      resetData: () => set({
        breathingHistory: [],
        meditationHistory: [],
        journalEntries: [],
        currentSession: null,
        stats: {
          totalMinutes: 0,
          sessionsCompleted: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastSessionDate: null,
        },
      }),
    }),
    {
      name: 'mindfulmoments-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
