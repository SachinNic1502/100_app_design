import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHALLENGES = [
  {
    id: 'daily-5k',
    name: '5K Daily Steps',
    description: 'Walk 5,000 steps today',
    target: 5000,
    type: 'steps',
    difficulty: 'easy',
    reward: { xp: 50, coins: 10 },
    icon: '🚶',
  },
  {
    id: 'daily-10k',
    name: '10K Daily Steps',
    description: 'Walk 10,000 steps today',
    target: 10000,
    type: 'steps',
    difficulty: 'medium',
    reward: { xp: 100, coins: 25 },
    icon: '🏃',
  },
  {
    id: 'daily-15k',
    name: '15K Daily Steps',
    description: 'Walk 15,000 steps today',
    target: 15000,
    type: 'steps',
    difficulty: 'hard',
    reward: { xp: 150, coins: 50 },
    icon: '🏃‍♂️',
  },
  {
    id: 'weekly-50k',
    name: '50K Weekly Steps',
    description: 'Walk 50,000 steps this week',
    target: 50000,
    type: 'steps',
    difficulty: 'medium',
    reward: { xp: 200, coins: 75 },
    icon: '📅',
  },
  {
    id: 'distance-5km',
    name: '5km Distance',
    description: 'Walk 5km today',
    target: 5000,
    type: 'distance',
    difficulty: 'medium',
    reward: { xp: 75, coins: 30 },
    icon: '📏',
  },
  {
    id: 'calories-200',
    name: '200 Calories',
    description: 'Burn 200 calories today',
    target: 200,
    type: 'calories',
    difficulty: 'easy',
    reward: { xp: 60, coins: 20 },
    icon: '🔥',
  },
];

const ACHIEVEMENTS = [
  { id: 'first-walk', name: 'First Walk', description: 'Complete your first walk', icon: '👟', xp: 25 },
  { id: 'week-streak', name: 'Week Warrior', description: 'Walk for 7 days straight', icon: '🔥', xp: 100 },
  { id: 'month-streak', name: 'Monthly Master', description: 'Walk for 30 days straight', icon: '👑', xp: 500 },
  { id: '100k-steps', name: '100K Steps', description: 'Walk 100,000 total steps', icon: '🏆', xp: 200 },
  { id: '1m-steps', name: 'Million Steps', description: 'Walk 1,000,000 total steps', icon: '🌟', xp: 1000 },
];

export const useStepStore = create(
  persist(
    (set, get) => ({
      // Current stats
      todaySteps: 0,
      todayDistance: 0,
      todayCalories: 0,
      isTracking: false,
      stepCounter: 0, // For sequential step counting
      
      // History
      stepHistory: [],
      challengeHistory: [],
      achievements: [],
      
      // User profile
      level: 1,
      xp: 0,
      coins: 0,
      totalSteps: 0,
      currentStreak: 0,
      longestStreak: 0,
      
      // Goals
      dailyGoal: 10000,
      activeChallenges: [],
      
      // Add steps
      addSteps: (steps, distance = 0, calories = 0, timestamp = new Date().toISOString()) => {
        const entry = { steps, distance, calories, timestamp, id: Date.now() };
        
        set((state) => ({
          todaySteps: state.todaySteps + steps,
          todayDistance: state.todayDistance + distance,
          todayCalories: state.todayCalories + calories,
          stepHistory: [...state.stepHistory.filter(h => 
            new Date(h.timestamp).toDateString() !== new Date().toDateString()
          ), entry],
          totalSteps: state.totalSteps + steps,
        }));
        
        // Check challenges
        get().checkChallenges();
        
        // Add XP for steps
        const xpGained = Math.floor(steps / 100);
        get().addXP(xpGained);
      },
      
      // Start/stop tracking
      startTracking: () => set({ isTracking: true }),
      stopTracking: () => set({ isTracking: false }),
      
      // Reset daily stats
      resetDaily: () => {
        set({
          todaySteps: 0,
          todayDistance: 0,
          todayCalories: 0,
          activeChallenges: [],
        });
      },
      
      // Set daily goal
      setDailyGoal: (goal) => set({ dailyGoal: goal }),
      
      // XP and level system
      addXP: (amount) => {
        set((state) => {
          const newXP = state.xp + amount;
          const newLevel = Math.floor(newXP / 500) + 1;
          return {
            xp: newXP,
            level: newLevel,
          };
        });
      },
      
      addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
      
      // Challenge system
      startChallenge: (challengeId) => {
        const challenge = CHALLENGES.find(c => c.id === challengeId);
        if (!challenge) return;
        
        set((state) => ({
          activeChallenges: [...state.activeChallenges, {
            ...challenge,
            startedAt: new Date().toISOString(),
            progress: 0,
          }],
        }));
      },
      
      checkChallenges: () => {
        const { todaySteps, todayDistance, todayCalories, activeChallenges } = get();
        
        activeChallenges.forEach((challenge) => {
          let progress = 0;
          switch (challenge.type) {
            case 'steps':
              progress = todaySteps;
              break;
            case 'distance':
              progress = todayDistance;
              break;
            case 'calories':
              progress = todayCalories;
              break;
          }
          
          if (progress >= challenge.target && !challenge.completed) {
            // Complete challenge
            get().completeChallenge(challenge.id);
          }
        });
      },
      
      completeChallenge: (challengeId) => {
        const challenge = CHALLENGES.find(c => c.id === challengeId);
        if (!challenge) return;
        
        set((state) => ({
          activeChallenges: state.activeChallenges.map(c =>
            c.id === challengeId ? { ...c, completed: true, completedAt: new Date().toISOString() } : c
          ),
          challengeHistory: [...state.challengeHistory, {
            ...challenge,
            completedAt: new Date().toISOString(),
          }],
        }));
        
        // Give rewards
        get().addXP(challenge.reward.xp);
        get().addCoins(challenge.reward.coins);
      },
      
      // Achievement system
      unlockAchievement: (achievementId) => {
        const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
        if (!achievement) return;
        
        set((state) => {
          if (state.achievements.some(a => a.id === achievementId)) return state;
          
          return {
            achievements: [...state.achievements, {
              ...achievement,
              unlockedAt: new Date().toISOString(),
            }],
            xp: state.xp + achievement.xp,
          };
        });
      },
      
      // Update streak
      updateStreak: () => {
        const { stepHistory } = get();
        if (stepHistory.length === 0) {
          set({ currentStreak: 0 });
          return;
        }
        
        // Get unique dates
        const uniqueDates = [...new Set(stepHistory.map(h => new Date(h.timestamp).toDateString()))];
        const sortedDates = uniqueDates.sort((a, b) => new Date(b) - new Date(a));
        
        let streak = 0;
        let currentDate = new Date();
        
        for (const dateStr of sortedDates) {
          const date = new Date(dateStr);
          const diffDays = Math.floor((currentDate - date) / (1000 * 60 * 60 * 24));
          
          if (diffDays === 0 || diffDays === streak) {
            streak++;
            currentDate = date;
          } else {
            break;
          }
        }
        
        set((state) => ({
          currentStreak: streak,
          longestStreak: Math.max(streak, state.longestStreak),
        }));
        
        // Check streak achievements
        if (streak === 7) get().unlockAchievement('week-streak');
        if (streak === 30) get().unlockAchievement('month-streak');
      },
      
      // Get stats for period
      getWeekStats: () => {
        const { stepHistory } = get();
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        
        const weekData = stepHistory.filter(h => new Date(h.timestamp) >= weekAgo);
        
        if (weekData.length === 0) {
          return { steps: 0, distance: 0, calories: 0, days: 0 };
        }
        
        const stats = weekData.reduce(
          (acc, h) => ({
            steps: acc.steps + h.steps,
            distance: acc.distance + h.distance,
            calories: acc.calories + h.calories,
          }),
          { steps: 0, distance: 0, calories: 0 }
        );
        
        const uniqueDays = [...new Set(weekData.map(h => new Date(h.timestamp).toDateString()))].length;
        
        return { ...stats, days: uniqueDays };
      },
      
      // Check if goal reached today
      isGoalReached: () => {
        const { todaySteps, dailyGoal } = get();
        return todaySteps >= dailyGoal;
      },
      
      // Simulate step count (for demo)
      simulateSteps: () => {
        set((state) => ({ stepCounter: state.stepCounter + 1 }));
        const { stepCounter } = get();
        const stepIncrement = stepCounter; // Use sequential steps: 1, 2, 3, 4...
        const distance = stepIncrement * 0.7; // Average step length ~0.7m
        const calories = stepIncrement * 0.04; // ~0.04 calories per step
        
        get().addSteps(stepIncrement, distance, calories);
        return stepIncrement;
      },
    }),
    {
      name: 'stepcounter-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export { CHALLENGES, ACHIEVEMENTS };
