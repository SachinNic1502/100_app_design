import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { icons } from '../constants/icons';

// Savings Goal data interface
export interface SavingsGoal {
  id: string;
  name: string;
  icon: string;
  category: 'house' | 'car' | 'vacation' | 'education' | 'emergency' | 'retirement' | 'wedding' | 'gift' | 'other';
  targetAmount: number;
  currentAmount: number;
  currency: string;
  targetDate: string;
  isCompleted: boolean;
  autoContribution: boolean;
  contributionAmount: number;
  contributionFrequency: 'daily' | 'weekly' | 'monthly';
  notes?: string;
}

// Round-up data interface
export interface RoundUp {
  id: string;
  enabled: boolean;
  roundTo: 1 | 5 | 10;
  targetGoalId: string;
  totalSaved: number;
  monthlyAverage: number;
}

// Analytics data interface
export interface Analytics {
  totalSaved: number;
  totalTarget: number;
  activeGoals: number;
  completedGoals: number;
  monthlySavings: number;
  projectedMonthly: number;
}

interface SaveSmartStore {
  // State
  goals: SavingsGoal[];
  roundUp: RoundUp;
  analytics: Analytics;
  
  // Actions
  addGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  updateGoal: (id: string, updates: Partial<SavingsGoal>) => void;
  deleteGoal: (id: string) => void;
  addContribution: (id: string, amount: number) => void;
  updateRoundUp: (updates: Partial<RoundUp>) => void;
  calculateAnalytics: () => void;
}

// Initial savings goals data
const initialGoals: SavingsGoal[] = [
  {
    id: '1',
    name: 'Dream House',
    icon: icons.house,
    category: 'house',
    targetAmount: 50000,
    currentAmount: 12500,
    currency: 'USD',
    targetDate: '2028-01-01',
    isCompleted: false,
    autoContribution: true,
    contributionAmount: 500,
    contributionFrequency: 'monthly',
  },
  {
    id: '2',
    name: 'Emergency Fund',
    icon: icons.emergency,
    category: 'emergency',
    targetAmount: 10000,
    currentAmount: 7500,
    currency: 'USD',
    targetDate: '2026-12-31',
    isCompleted: false,
    autoContribution: true,
    contributionAmount: 200,
    contributionFrequency: 'monthly',
  },
  {
    id: '3',
    name: 'Vacation Fund',
    icon: icons.vacation,
    category: 'vacation',
    targetAmount: 5000,
    currentAmount: 3200,
    currency: 'USD',
    targetDate: '2026-07-01',
    isCompleted: false,
    autoContribution: false,
    contributionAmount: 0,
    contributionFrequency: 'monthly',
  },
];

const initialRoundUp: RoundUp = {
  id: 'roundup-1',
  enabled: true,
  roundTo: 5,
  targetGoalId: '1',
  totalSaved: 245,
  monthlyAverage: 85,
};

const initialAnalytics: Analytics = {
  totalSaved: 0,
  totalTarget: 0,
  activeGoals: 0,
  completedGoals: 0,
  monthlySavings: 0,
  projectedMonthly: 0,
};

const useSaveSmartStore = create<SaveSmartStore>()(
  persist(
    (set, get) => ({
      goals: initialGoals,
      roundUp: initialRoundUp,
      analytics: initialAnalytics,

      addGoal: (goal) => {
        const newGoal: SavingsGoal = {
          ...goal,
          id: Date.now().toString(),
        };
        set((state) => ({
          goals: [...state.goals, newGoal],
        }));
        get().calculateAnalytics();
      },

      updateGoal: (id, updates) => {
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id ? { ...goal, ...updates } : goal
          ),
        }));
        get().calculateAnalytics();
      },

      deleteGoal: (id) => {
        set((state) => ({
          goals: state.goals.filter((goal) => goal.id !== id),
        }));
        get().calculateAnalytics();
      },

      addContribution: (id, amount) => {
        set((state) => ({
          goals: state.goals.map((goal) => {
            if (goal.id === id) {
              const newAmount = goal.currentAmount + amount;
              const isCompleted = newAmount >= goal.targetAmount;
              return {
                ...goal,
                currentAmount: newAmount,
                isCompleted,
              };
            }
            return goal;
          }),
        }));
        get().calculateAnalytics();
      },

      updateRoundUp: (updates) => {
        set((state) => ({
          roundUp: { ...state.roundUp, ...updates },
        }));
      },

      calculateAnalytics: () => {
        const { goals, roundUp } = get();
        const activeGoals = goals.filter((g) => !g.isCompleted);
        const completedGoals = goals.filter((g) => g.isCompleted);

        const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
        const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);

        const monthlySavings = activeGoals
          .filter((g) => g.autoContribution)
          .reduce((sum, goal) => {
            const monthlyAmount = goal.contributionFrequency === 'daily'
              ? goal.contributionAmount * 30
              : goal.contributionFrequency === 'weekly'
              ? goal.contributionAmount * 4
              : goal.contributionAmount;
            return sum + monthlyAmount;
          }, 0);

        const projectedMonthly = monthlySavings + (roundUp.enabled ? roundUp.monthlyAverage : 0);

        set({
          analytics: {
            totalSaved,
            totalTarget,
            activeGoals: activeGoals.length,
            completedGoals: completedGoals.length,
            monthlySavings,
            projectedMonthly,
          },
        });
      },
    }),
    {
      name: 'savesmart-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Initialize analytics on load
useSaveSmartStore.getState().calculateAnalytics();

export default useSaveSmartStore;
