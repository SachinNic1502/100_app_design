import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Calculate cycle phase based on day of cycle
const getCyclePhase = (dayOfCycle) => {
  if (dayOfCycle <= 5) return 'menstruation';
  if (dayOfCycle <= 13) return 'follicular';
  if (dayOfCycle <= 15) return 'ovulation';
  return 'luteal';
};

// Calculate next period date
const calculateNextPeriod = (lastPeriodDate, cycleLength) => {
  const date = new Date(lastPeriodDate);
  date.setDate(date.getDate() + cycleLength);
  return date.toISOString().split('T')[0];
};

// Calculate fertile window (typically days 10-16 of cycle)
const calculateFertileWindow = (lastPeriodDate) => {
  const date = new Date(lastPeriodDate);
  const fertileStart = new Date(date);
  fertileStart.setDate(date.getDate() + 10);
  const fertileEnd = new Date(date);
  fertileEnd.setDate(date.getDate() + 16);
  return {
    start: fertileStart.toISOString().split('T')[0],
    end: fertileEnd.toISOString().split('T')[0],
  };
};

export const useCycleStore = create(
  persist(
    (set, get) => ({
      // User Profile
      profile: {
        name: '',
        age: null,
        cycleLength: 28, // Average cycle length
        periodLength: 5,
        lutealPhaseLength: 14,
        lastPeriodDate: null,
        birthControl: false,
        birthControlType: null,
        pregnancyMode: false,
        tryingToConceive: false,
      },

      // Cycle History
      periods: [],
      symptoms: [],
      moods: [],
      sexualActivity: [],
      temperatureReadings: [],
      notes: [],

      // Current Day Data
      todayData: {
        flow: null, // 'light', 'medium', 'heavy', 'spotting'
        symptoms: [],
        mood: null,
        temperature: null,
        sexualActivity: null, // 'protected', 'unprotected'
        pillTaken: null,
        note: '',
      },

      // Settings
      settings: {
        notifications: true,
        periodReminderDays: 2,
        ovulationReminder: true,
        fertileWindowReminder: true,
        pillReminder: false,
        symptomReminder: false,
        theme: 'auto',
      },

      // Actions
      updateProfile: (profileData) => set((state) => ({
        profile: { ...state.profile, ...profileData }
      })),

      addPeriod: (period) => set((state) => ({
        periods: [...state.periods, {
          id: Date.now().toString(),
          date: period.date,
          flow: period.flow || 'medium',
          symptoms: period.symptoms || [],
          notes: period.notes || '',
        }].sort((a, b) => new Date(b.date) - new Date(a.date))
      })),

      removePeriod: (id) => set((state) => ({
        periods: state.periods.filter(p => p.id !== id)
      })),

      addSymptom: (symptom) => set((state) => ({
        symptoms: [...state.symptoms, {
          id: Date.now().toString(),
          date: symptom.date || new Date().toISOString().split('T')[0],
          type: symptom.type,
          severity: symptom.severity || 1,
          notes: symptom.notes || '',
        }].sort((a, b) => new Date(b.date) - new Date(a.date))
      })),

      addMood: (mood) => set((state) => ({
        moods: [...state.moods, {
          id: Date.now().toString(),
          date: mood.date || new Date().toISOString().split('T')[0],
          mood: mood.mood,
          intensity: mood.intensity || 3,
          notes: mood.notes || '',
        }].sort((a, b) => new Date(b.date) - new Date(a.date))
      })),

      addNote: (note) => set((state) => ({
        notes: [...state.notes, {
          id: Date.now().toString(),
          date: note.date || new Date().toISOString().split('T')[0],
          content: note.content,
          category: note.category || 'general',
        }].sort((a, b) => new Date(b.date) - new Date(a.date))
      })),

      updateTodayData: (data) => set((state) => ({
        todayData: { ...state.todayData, ...data }
      })),

      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      // Getters
      getCycleDay: () => {
        const { profile } = get();
        if (!profile.lastPeriodDate) return null;
        const lastPeriod = new Date(profile.lastPeriodDate);
        const today = new Date();
        const diffTime = Math.abs(today - lastPeriod);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays % profile.cycleLength || profile.cycleLength;
      },

      getCurrentPhase: () => {
        const day = get().getCycleDay();
        if (!day) return null;
        return getCyclePhase(day);
      },

      getNextPeriodDate: () => {
        const { profile } = get();
        if (!profile.lastPeriodDate) return null;
        return calculateNextPeriod(profile.lastPeriodDate, profile.cycleLength);
      },

      getFertileWindow: () => {
        const { profile } = get();
        if (!profile.lastPeriodDate) return null;
        return calculateFertileWindow(profile.lastPeriodDate);
      },

      getOvulationDate: () => {
        const { profile } = get();
        if (!profile.lastPeriodDate) return null;
        const date = new Date(profile.lastPeriodDate);
        date.setDate(date.getDate() + 14);
        return date.toISOString().split('T')[0];
      },

      getDaysUntilPeriod: () => {
        const nextPeriod = get().getNextPeriodDate();
        if (!nextPeriod) return null;
        const today = new Date();
        const next = new Date(nextPeriod);
        const diffTime = next - today;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      },

      getPeriodPrediction: (months = 3) => {
        const { profile } = get();
        if (!profile.lastPeriodDate) return [];
        
        const predictions = [];
        let lastPeriod = new Date(profile.lastPeriodDate);
        
        for (let i = 0; i < months; i++) {
          lastPeriod.setDate(lastPeriod.getDate() + profile.cycleLength);
          predictions.push({
            month: lastPeriod.toLocaleString('default', { month: 'short' }),
            date: lastPeriod.toISOString().split('T')[0],
            day: lastPeriod.getDate(),
          });
        }
        
        return predictions;
      },

      getCycleStatistics: () => {
        const { periods, profile } = get();
        if (periods.length < 2) return null;

        const cycleLengths = [];
        for (let i = 0; i < periods.length - 1; i++) {
          const date1 = new Date(periods[i].date);
          const date2 = new Date(periods[i + 1].date);
          const diff = Math.abs(date1 - date2);
          cycleLengths.push(Math.ceil(diff / (1000 * 60 * 60 * 24)));
        }

        const averageCycleLength = Math.round(
          cycleLengths.reduce((a, b) => a + b, 0) / cycleLengths.length
        );

        return {
          averageCycleLength,
          shortestCycle: Math.min(...cycleLengths),
          longestCycle: Math.max(...cycleLengths),
          totalPeriods: periods.length,
          averagePeriodLength: profile.periodLength,
        };
      },

      getSymptomsByCategory: () => {
        const { symptoms } = get();
        const categories = {};
        
        symptoms.forEach(symptom => {
          if (!categories[symptom.type]) {
            categories[symptom.type] = [];
          }
          categories[symptom.type].push(symptom);
        });
        
        return categories;
      },

      getMoodPatterns: () => {
        const { moods } = get();
        const moodCounts = {};
        
        moods.forEach(m => {
          moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1;
        });
        
        return moodCounts;
      },

      // Clear all data (for testing/reset)
      resetData: () => set({
        periods: [],
        symptoms: [],
        moods: [],
        sexualActivity: [],
        temperatureReadings: [],
        notes: [],
        todayData: {
          flow: null,
          symptoms: [],
          mood: null,
          temperature: null,
          sexualActivity: null,
          pillTaken: null,
          note: '',
        },
      }),
    }),
    {
      name: 'cycletrack-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
