// HydroHelper - Zustand Store for Water Tracking
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getToday = () => new Date().toISOString().split('T')[0];

const getDefaultReminders = () => [
  { id: 1, time: '08:00', enabled: true, label: 'Morning Hydration' },
  { id: 2, time: '10:00', enabled: true, label: 'Mid-Morning Boost' },
  { id: 3, time: '12:00', enabled: true, label: 'Lunchtime Hydration' },
  { id: 4, time: '14:00', enabled: true, label: 'Afternoon Refresh' },
  { id: 5, time: '16:00', enabled: true, label: 'Late Afternoon' },
  { id: 6, time: '18:00', enabled: true, label: 'Evening Hydration' },
  { id: 7, time: '20:00', enabled: false, label: 'Night Time' },
];

export const useWaterStore = create(
  persist(
    (set, get) => ({
      // User Settings
      dailyGoal: 2500, // ml
      glassSize: 250, // ml
      reminderEnabled: true,
      
      // Today's Data
      todayIntake: 0,
      todayEntries: [], // Array of { time, amount, id }
      currentStreak: 0,
      lastStreakDate: null,
      
      // History - Object with date keys
      history: {},
      
      // Reminders
      reminders: getDefaultReminders(),
      
      // Achievements
      achievements: [
        { id: 1, title: 'First Drop', description: 'Log your first glass of water', icon: '💧', unlocked: false },
        { id: 2, title: 'Daily Goal', description: 'Reach your daily water goal', icon: '🎯', unlocked: false },
        { id: 3, title: '3-Day Streak', description: 'Meet your goal for 3 days', icon: '🔥', unlocked: false },
        { id: 4, title: 'Week Warrior', description: 'Meet your goal for 7 days', icon: '🏆', unlocked: false },
        { id: 5, title: 'Hydration Master', description: 'Meet your goal for 30 days', icon: '👑', unlocked: false },
      ],
      
      // Actions
      addWater: (amount) => {
        const today = getToday();
        const entry = {
          id: Date.now(),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          amount,
        };
        
        set((state) => {
          const newTodayIntake = state.todayIntake + amount;
          const newTodayEntries = [...state.todayEntries, entry];
          
          // Update history
          const newHistory = { ...state.history };
          newHistory[today] = {
            intake: newTodayIntake,
            entries: newTodayEntries,
            goalMet: newTodayIntake >= state.dailyGoal,
          };
          
          // Check achievements
          const newAchievements = [...state.achievements];
          if (!newAchievements[0].unlocked) newAchievements[0].unlocked = true;
          if (newTodayIntake >= state.dailyGoal && !newAchievements[1].unlocked) {
            newAchievements[1].unlocked = true;
          }
          
          return {
            todayIntake: newTodayIntake,
            todayEntries: newTodayEntries,
            history: newHistory,
            achievements: newAchievements,
          };
        });
      },
      
      removeWater: (entryId) => {
        const today = getToday();
        
        set((state) => {
          const entry = state.todayEntries.find(e => e.id === entryId);
          if (!entry) return state;
          
          const newTodayEntries = state.todayEntries.filter(e => e.id !== entryId);
          const newTodayIntake = state.todayIntake - entry.amount;
          
          const newHistory = { ...state.history };
          newHistory[today] = {
            intake: newTodayIntake,
            entries: newTodayEntries,
            goalMet: newTodayIntake >= state.dailyGoal,
          };
          
          return {
            todayIntake: newTodayIntake,
            todayEntries: newTodayEntries,
            history: newHistory,
          };
        });
      },
      
      updateDailyGoal: (goal) => set({ dailyGoal: goal }),
      updateGlassSize: (size) => set({ glassSize: size }),
      
      toggleReminder: (id) => {
        set((state) => ({
          reminders: state.reminders.map(r =>
            r.id === id ? { ...r, enabled: !r.enabled } : r
          ),
        }));
      },
      
      updateReminderTime: (id, newTime) => {
        set((state) => ({
          reminders: state.reminders.map(r =>
            r.id === id ? { ...r, time: newTime } : r
          ),
        }));
      },
      
      addReminder: (time, label) => {
        set((state) => ({
          reminders: [
            ...state.reminders,
            { id: Date.now(), time, enabled: true, label },
          ],
        }));
      },
      
      removeReminder: (id) => {
        set((state) => ({
          reminders: state.reminders.filter(r => r.id !== id),
        }));
      },
      
      resetToday: () => {
        const today = getToday();
        set((state) => {
          const newHistory = { ...state.history };
          newHistory[today] = { intake: 0, entries: [], goalMet: false };
          return {
            todayIntake: 0,
            todayEntries: [],
            history: newHistory,
          };
        });
      },
      
      // Check and update streak
      updateStreak: () => {
        const today = getToday();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        set((state) => {
          const yesterdayGoalMet = state.history[yesterdayStr]?.goalMet || false;
          const todayGoalMet = state.todayIntake >= state.dailyGoal;
          
          let newStreak = state.currentStreak;
          let newLastStreakDate = state.lastStreakDate;
          
          if (todayGoalMet) {
            if (state.lastStreakDate === yesterdayStr || state.lastStreakDate === today) {
              newStreak = state.lastStreakDate === today ? state.currentStreak : state.currentStreak + 1;
            } else {
              newStreak = 1;
            }
            newLastStreakDate = today;
          }
          
          // Update achievements based on streak
          const newAchievements = [...state.achievements];
          if (newStreak >= 3 && !newAchievements[2].unlocked) newAchievements[2].unlocked = true;
          if (newStreak >= 7 && !newAchievements[3].unlocked) newAchievements[3].unlocked = true;
          if (newStreak >= 30 && !newAchievements[4].unlocked) newAchievements[4].unlocked = true;
          
          return {
            currentStreak: newStreak,
            lastStreakDate: newLastStreakDate,
            achievements: newAchievements,
          };
        });
      },
      
      // Getters
      getProgress: () => {
        const { todayIntake, dailyGoal } = get();
        return Math.min(todayIntake / dailyGoal, 1);
      },
      
      getRemaining: () => {
        const { todayIntake, dailyGoal } = get();
        return Math.max(dailyGoal - todayIntake, 0);
      },
      
      getWeeklyData: () => {
        const { history } = get();
        const weekData = [];
        for (let i = 6; i >= 0; i--) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];
          weekData.push({
            day: date.toLocaleDateString('en', { weekday: 'short' }),
            date: dateStr,
            intake: history[dateStr]?.intake || 0,
            goalMet: history[dateStr]?.goalMet || false,
          });
        }
        return weekData;
      },
      
      getTodayEntries: () => get().todayEntries,
    }),
    {
      name: 'hydrohelper-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
