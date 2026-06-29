import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Habit {
  id: string;
  name: string;
  goal: string;
  category: 'Body' | 'Mind' | 'Wealth' | 'Spirit';
  icon: string;
  color: string;
  completedDays: string[]; // ISO Strings for completed dates
  streak: number;
  type: 'daily' | 'weekly';
}

interface HabitHeroState {
  habits: Habit[];
  xp: number;
  level: number;
  
  // Actions
  addHabit: (habit: Omit<Habit, 'id' | 'completedDays' | 'streak'>) => void;
  toggleHabit: (id: string, date: string) => void;
  deleteHabit: (id: string) => void;
  calculateStreak: (completedDays: string[]) => number;
}

export const useHabitHeroStore = create<HabitHeroState>()(
  persist(
    (set, get) => ({
      habits: [
        {
          id: '1',
          name: 'Morning Meditation',
          goal: '10 mins of silence',
          category: 'Mind',
          icon: 'Wind',
          color: '#38BDF8', // Sky
          completedDays: [],
          streak: 0,
          type: 'daily'
        },
        {
          id: '2',
          name: 'Power Hour',
          goal: 'Deep work focus',
          category: 'Wealth',
          icon: 'Zap',
          color: '#F59E0B', // Amber
          completedDays: [],
          streak: 0,
          type: 'daily'
        },
        {
          id: '3',
          name: 'Warrior Workout',
          goal: 'Push your limits',
          category: 'Body',
          icon: 'Heart',
          color: '#F43F5E', // Rose
          completedDays: [],
          streak: 0,
          type: 'daily'
        }
      ],
      xp: 0,
      level: 1,

      addHabit: (habitData: Omit<Habit, 'id' | 'completedDays' | 'streak'>) => set((state: HabitHeroState) => ({
        habits: [
          ...state.habits,
          {
            ...habitData,
            id: Math.random().toString(36).substring(7),
            completedDays: [],
            streak: 0,
          }
        ]
      })),

      toggleHabit: (id: string, date: string) => {
        const { habits } = get();
        const updatedHabits = habits.map((h: Habit) => {
          if (h.id === id) {
            const isDone = h.completedDays.includes(date);
            const newDays = isDone 
              ? h.completedDays.filter((d: string) => d !== date)
              : [...h.completedDays, date];
            
            return {
              ...h,
              completedDays: newDays,
              streak: get().calculateStreak(newDays)
            };
          }
          return h;
        });

        const currentHabit = updatedHabits.find((h: Habit) => h.id === id);
        const isNowDone = currentHabit?.completedDays.includes(date);
        const xpGain = isNowDone ? 15 : -5;

        set((state: HabitHeroState) => {
          const newXP = Math.max(0, state.xp + xpGain);
          return { 
            habits: updatedHabits,
            xp: newXP,
            level: Math.floor(newXP / 100) + 1
          };
        });
      },

      deleteHabit: (id: string) => set((state: HabitHeroState) => ({
        habits: state.habits.filter((h: Habit) => h.id !== id)
      })),

      calculateStreak: (completedDays: string[]) => {
        if (completedDays.length === 0) return 0;
        const today = new Date();
        today.setHours(0,0,0,0);
        
        const sorted = [...new Set(completedDays)]
          .map(d => new Date(d))
          .sort((a, b) => b.getTime() - a.getTime());
          
        let streak = 0;
        let currentDate = today;

        // Check if done today or yesterday to continue streak
        const lastDone = sorted[0];
        lastDone.setHours(0,0,0,0);
        
        const diffDays = Math.floor((today.getTime() - lastDone.getTime()) / (1000 * 3600 * 24));
        if (diffDays > 1) return 0; // Streak broken

        for (let i = 0; i < sorted.length; i++) {
          const d = sorted[i];
          d.setHours(0,0,0,0);
          
          if (i === 0) {
            streak = 1;
            currentDate = d;
            continue;
          }

          const expectedDate = new Date(currentDate);
          expectedDate.setDate(expectedDate.getDate() - 1);
          
          if (d.getTime() === expectedDate.getTime()) {
            streak++;
            currentDate = d;
          } else {
            break;
          }
        }
        return streak;
      }

    }),
    {
      name: 'habit-hero-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

