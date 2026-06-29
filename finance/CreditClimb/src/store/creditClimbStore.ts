import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Credit Score Types
export type CreditScoreRange = 'excellent' | 'good' | 'fair' | 'poor';

export interface CreditScore {
  id: string;
  score: number;
  range: CreditScoreRange;
  date: string;
  factors: CreditFactor[];
}

export interface CreditFactor {
  id: string;
  name: string;
  impact: 'high' | 'medium' | 'low';
  value: number;
  description: string;
}

export interface CreditTip {
  id: string;
  title: string;
  description: string;
  category: 'payment' | 'utilization' | 'history' | 'inquiries' | 'diversity';
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  createdAt: string;
}

export interface CreditGoal {
  id: string;
  targetScore: number;
  currentScore: number;
  targetDate: string;
  createdAt: string;
}

interface CreditClimbStore {
  // State
  creditScores: CreditScore[];
  currentScore: CreditScore | null;
  tips: CreditTip[];
  goals: CreditGoal[];
  
  // Actions
  addCreditScore: (score: Omit<CreditScore, 'id'>) => void;
  updateCreditScore: (id: string, score: Partial<CreditScore>) => void;
  deleteCreditScore: (id: string) => void;
  
  addTip: (tip: Omit<CreditTip, 'id' | 'createdAt'>) => void;
  updateTip: (id: string, tip: Partial<CreditTip>) => void;
  deleteTip: (id: string) => void;
  completeTip: (id: string) => void;
  
  addGoal: (goal: Omit<CreditGoal, 'id' | 'createdAt'>) => void;
  updateGoal: (id: string, goal: Partial<CreditGoal>) => void;
  deleteGoal: (id: string) => void;
  
  // Computed
  getScoreRange: (score: number) => CreditScoreRange;
  getScoreProgress: () => number;
}

const getScoreRange = (score: number): CreditScoreRange => {
  if (score >= 780) return 'excellent';
  if (score >= 670) return 'good';
  if (score >= 580) return 'fair';
  return 'poor';
};

export const useCreditClimbStore = create<CreditClimbStore>()(
  persist(
    (set, get) => ({
      // Initial State
      creditScores: [],
      currentScore: null,
      tips: [],
      goals: [],
      
      // Credit Score Actions
      addCreditScore: (scoreData) => {
        const newScore: CreditScore = {
          ...scoreData,
          id: Date.now().toString(),
          range: getScoreRange(scoreData.score),
        };
        set((state) => ({
          creditScores: [...state.creditScores, newScore],
          currentScore: newScore,
        }));
      },
      
      updateCreditScore: (id, scoreData) => {
        set((state) => ({
          creditScores: state.creditScores.map((s) =>
            s.id === id ? { ...s, ...scoreData, range: getScoreRange(scoreData.score || s.score) } : s
          ),
          currentScore:
            state.currentScore?.id === id
              ? { ...state.currentScore, ...scoreData, range: getScoreRange(scoreData.score || state.currentScore.score) }
              : state.currentScore,
        }));
      },
      
      deleteCreditScore: (id) => {
        set((state) => ({
          creditScores: state.creditScores.filter((s) => s.id !== id),
          currentScore: state.currentScore?.id === id ? null : state.currentScore,
        }));
      },
      
      // Tip Actions
      addTip: (tipData) => {
        const newTip: CreditTip = {
          ...tipData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ tips: [...state.tips, newTip] }));
      },
      
      updateTip: (id, tipData) => {
        set((state) => ({
          tips: state.tips.map((t) => (t.id === id ? { ...t, ...tipData } : t)),
        }));
      },
      
      deleteTip: (id) => {
        set((state) => ({ tips: state.tips.filter((t) => t.id !== id) }));
      },
      
      completeTip: (id) => {
        set((state) => ({
          tips: state.tips.map((t) => (t.id === id ? { ...t, completed: true } : t)),
        }));
      },
      
      // Goal Actions
      addGoal: (goalData) => {
        const newGoal: CreditGoal = {
          ...goalData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ goals: [...state.goals, newGoal] }));
      },
      
      updateGoal: (id, goalData) => {
        set((state) => ({
          goals: state.goals.map((g) => (g.id === id ? { ...g, ...goalData } : g)),
        }));
      },
      
      deleteGoal: (id) => {
        set((state) => ({ goals: state.goals.filter((g) => g.id !== id) }));
      },
      
      // Computed
      getScoreRange,
      getScoreProgress: () => {
        const { currentScore, goals } = get();
        if (!currentScore || goals.length === 0) return 0;
        const latestGoal = goals[goals.length - 1];
        const totalProgress = latestGoal.targetScore - latestGoal.currentScore;
        const currentProgress = currentScore.score - latestGoal.currentScore;
        return Math.min(Math.max((currentProgress / totalProgress) * 100, 0), 100);
      },
    }),
    {
      name: 'credit-climb-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
