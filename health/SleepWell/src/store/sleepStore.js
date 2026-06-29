import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist } from 'zustand/middleware';

export const useSleepStore = create(
  persist(
    (set, get) => ({
      // Sleep tracking state
      isTracking: false,
      currentSession: null,
      sessions: [],
      
      // Sleep goals
      sleepGoal: 8, // hours
      bedtimeGoal: '22:00',
      wakeTimeGoal: '06:00',
      
      // Sleep sounds
      soundEnabled: false,
      currentSound: null,
      volume: 0.5,
      
      // Smart alarm
      alarmEnabled: false,
      alarmTime: '07:00',
      smartAlarmWindow: 30, // minutes
      
      // Sleep quality factors
      factors: {
        caffeine: false,
        exercise: false,
        stress: false,
        screenTime: false,
        temperature: false,
      },
      
      // Actions
      startSleepTracking: () => {
        const session = {
          id: Date.now(),
          startTime: new Date().toISOString(),
          endTime: null,
          duration: 0,
          stages: {
            deep: 0,
            light: 0,
            rem: 0,
            awake: 0,
          },
          quality: null,
          factors: { ...get().factors },
          notes: '',
        };
        
        set({
          isTracking: true,
          currentSession: session,
        });
      },
      
      stopSleepTracking: () => {
        const { currentSession, sessions } = get();
        if (!currentSession) return;
        
        const endTime = new Date().toISOString();
        const startTime = new Date(currentSession.startTime);
        const endTimeDate = new Date(endTime);
        const duration = Math.floor((endTimeDate - startTime) / (1000 * 60 * 60 * 10)) / 10; // hours with 1 decimal
        
        // Simulate sleep stages (in real app, this would come from sleep tracking API)
        const stages = {
          deep: Math.floor(duration * 0.2 * 60), // 20% of sleep in minutes
          light: Math.floor(duration * 0.5 * 60), // 50% of sleep in minutes
          rem: Math.floor(duration * 0.2 * 60), // 20% of sleep in minutes
          awake: Math.floor(duration * 0.1 * 60), // 10% of sleep in minutes
        };
        
        // Calculate sleep quality based on duration and factors
        const quality = calculateSleepQuality(duration, currentSession.factors);
        
        const completedSession = {
          ...currentSession,
          endTime,
          duration,
          stages,
          quality,
        };
        
        set({
          isTracking: false,
          currentSession: null,
          sessions: [completedSession, ...sessions],
        });
      },
      
      updateSleepFactors: (factor, value) => {
        set(state => ({
          factors: {
            ...state.factors,
            [factor]: value,
          },
        }));
      },
      
      setSleepGoal: (hours) => {
        set({ sleepGoal: hours });
      },
      
      setBedtimeGoal: (time) => {
        set({ bedtimeGoal: time });
      },
      
      setWakeTimeGoal: (time) => {
        set({ wakeTimeGoal: time });
      },
      
      toggleSound: (sound) => {
        const { currentSound, soundEnabled } = get();
        set({
          soundEnabled: !soundEnabled || currentSound !== sound,
          currentSound: !soundEnabled || currentSound !== sound ? sound : null,
        });
      },
      
      setVolume: (volume) => {
        set({ volume });
      },
      
      toggleAlarm: () => {
        set(state => ({ alarmEnabled: !state.alarmEnabled }));
      },
      
      setAlarmTime: (time) => {
        set({ alarmTime: time });
      },
      
      setSmartAlarmWindow: (minutes) => {
        set({ smartAlarmWindow: minutes });
      },
      
      // Analytics
      getAverageSleepDuration: () => {
        const { sessions } = get();
        if (sessions.length === 0) return 0;
        
        const total = sessions.reduce((sum, session) => sum + session.duration, 0);
        return Math.round((total / sessions.length) * 10) / 10;
      },
      
      getSleepQualityAverage: () => {
        const { sessions } = get();
        if (sessions.length === 0) return 0;
        
        const qualityMap = { veryPoor: 1, poor: 2, fair: 3, good: 4, excellent: 5 };
        const total = sessions.reduce((sum, session) => sum + (qualityMap[session.quality] || 3), 0);
        return Math.round((total / sessions.length) * 10) / 10;
      },
      
      getWeeklyStats: () => {
        const { sessions } = get();
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        
        const weeklySessions = sessions.filter(
          session => new Date(session.startTime) >= oneWeekAgo
        );
        
        return {
          totalSleep: weeklySessions.reduce((sum, s) => sum + s.duration, 0),
          averageQuality: weeklySessions.length > 0 
            ? weeklySessions.reduce((sum, s) => {
                const qualityMap = { veryPoor: 1, poor: 2, fair: 3, good: 4, excellent: 5 };
                return sum + (qualityMap[s.quality] || 3);
              }, 0) / weeklySessions.length
            : 0,
          nights: weeklySessions.length,
        };
      },
      
      getMonthlyTrends: () => {
        const { sessions } = get();
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        
        const recentSessions = sessions.filter(
          session => new Date(session.startTime) >= thirtyDaysAgo
        );
        
        // Group by week
        const weeklyData = [];
        for (let i = 3; i >= 0; i--) {
          const weekStart = new Date();
          weekStart.setDate(weekStart.getDate() - (i * 7));
          weekStart.setHours(0, 0, 0, 0);
          
          const weekEnd = new Date(weekStart);
          weekEnd.setDate(weekEnd.getDate() + 7);
          
          const weekSessions = recentSessions.filter(session => {
            const sessionDate = new Date(session.startTime);
            return sessionDate >= weekStart && sessionDate < weekEnd;
          });
          
          weeklyData.push({
            week: `Week ${4 - i}`,
            avgDuration: weekSessions.length > 0 
              ? Math.round((weekSessions.reduce((sum, s) => sum + s.duration, 0) / weekSessions.length) * 10) / 10
              : 0,
            avgQuality: weekSessions.length > 0
              ? Math.round((weekSessions.reduce((sum, s) => {
                  const qualityMap = { veryPoor: 1, poor: 2, fair: 3, good: 4, excellent: 5 };
                  return sum + (qualityMap[s.quality] || 3);
                }, 0) / weekSessions.length) * 10) / 10
              : 0,
          });
        }
        
        return weeklyData;
      },
    }),
    {
      name: 'sleepwell-storage',
      storage: {
        getItem: async (name) => {
          const value = await AsyncStorage.getItem(name);
          return value ? JSON.parse(value) : null;
        },
        setItem: async (name, value) => {
          await AsyncStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: async (name) => {
          await AsyncStorage.removeItem(name);
        },
      },
    }
  )
);

// Helper function to calculate sleep quality
function calculateSleepQuality(duration, factors) {
  let score = 3; // Base score (fair)
  
  // Duration scoring
  if (duration >= 7 && duration <= 9) score += 1; // Good duration
  else if (duration < 6 || duration > 10) score -= 1; // Poor duration
  
  // Factors scoring
  const negativeFactors = Object.values(factors).filter(Boolean).length;
  score -= negativeFactors * 0.5;
  
  // Convert score to quality
  if (score >= 4.5) return 'excellent';
  if (score >= 3.5) return 'good';
  if (score >= 2.5) return 'fair';
  if (score >= 1.5) return 'poor';
  return 'veryPoor';
}
