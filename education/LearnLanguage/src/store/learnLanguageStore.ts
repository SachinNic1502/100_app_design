import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Language types
export type Language = 'spanish' | 'french' | 'german' | 'italian' | 'japanese' | 'korean' | 'chinese' | 'other';

// Flashcard status
export type CardStatus = 'new' | 'learning' | 'mastered' | 'review';

// Vocabulary card
export interface VocabularyCard {
  id: string;
  word: string;
  translation: string;
  language: Language;
  status: CardStatus;
  level: number; // Spaced-repetition level
  nextReview: string; // ISO date string
  reviewCount: number;
  correctCount: number;
  incorrectCount: number;
  example?: string;
  audio?: string; // Audio URL or base64
  createdAt: string;
}

// Lesson
export interface Lesson {
  id: string;
  title: string;
  language: Language;
  description: string;
  cards: string[]; // Card IDs
  order: number;
  completed: boolean;
  progress: number; // 0-100
  createdAt: string;
}

// Settings
export interface LanguageSettings {
  targetLanguage: Language;
  dailyGoal: number; // Number of cards to review daily
  enableAudio: boolean;
  autoPlayAudio: boolean;
  spacedRepetitionEnabled: boolean;
  notificationEnabled: boolean;
  reminderTime: string; // HH:MM format
}

// Learning statistics
export interface LearningStats {
  totalCards: number;
  masteredCards: number;
  learningCards: number;
  newCards: number;
  streakDays: number;
  todayReviewed: number;
  todayCorrect: number;
  todayIncorrect: number;
  totalStudyTime: number; // in minutes
}

interface LearnLanguageState {
  cards: VocabularyCard[];
  lessons: Lesson[];
  settings: LanguageSettings;
  stats: LearningStats;
  
  // Actions
  addCard: (card: Omit<VocabularyCard, 'id' | 'createdAt' | 'nextReview' | 'status' | 'level' | 'reviewCount' | 'correctCount' | 'incorrectCount'>) => void;
  updateCard: (id: string, card: Partial<VocabularyCard>) => void;
  deleteCard: (id: string) => void;
  reviewCard: (id: string, correct: boolean) => void;
  
  addLesson: (lesson: Omit<Lesson, 'id' | 'createdAt' | 'completed' | 'progress'>) => void;
  updateLesson: (id: string, lesson: Partial<Lesson>) => void;
  deleteLesson: (id: string) => void;
  completeLesson: (id: string) => void;
  
  updateSettings: (settings: Partial<LanguageSettings>) => void;
  
  // Computed selectors
  getCardsByStatus: (status: CardStatus) => VocabularyCard[];
  getCardsByLanguage: (language: Language) => VocabularyCard[];
  getDueCards: () => VocabularyCard[];
  getStats: () => LearningStats;
}

const defaultSettings: LanguageSettings = {
  targetLanguage: 'spanish',
  dailyGoal: 20,
  enableAudio: true,
  autoPlayAudio: false,
  spacedRepetitionEnabled: true,
  notificationEnabled: true,
  reminderTime: '09:00',
};

const calculateNextReview = (level: number, correct: boolean): string => {
  const now = new Date();
  const baseInterval = [1, 3, 7, 14, 30, 90, 180]; // Days for each level
  
  if (!correct) {
    // Reset to level 0 if incorrect
    const nextDate = new Date(now);
    nextDate.setDate(nextDate.getDate() + 1);
    return nextDate.toISOString();
  }
  
  const daysToAdd = baseInterval[Math.min(level, baseInterval.length - 1)];
  const nextDate = new Date(now);
  nextDate.setDate(nextDate.getDate() + daysToAdd);
  return nextDate.toISOString();
};

const useLearnLanguageStore = create<LearnLanguageState>()(
  persist(
    (set, get) => ({
      cards: [],
      lessons: [],
      settings: defaultSettings,
      stats: {
        totalCards: 0,
        masteredCards: 0,
        learningCards: 0,
        newCards: 0,
        streakDays: 0,
        todayReviewed: 0,
        todayCorrect: 0,
        todayIncorrect: 0,
        totalStudyTime: 0,
      },
      
      addCard: (card) => {
        const newCard: VocabularyCard = {
          ...card,
          id: Date.now().toString(),
          status: 'new',
          level: 0,
          nextReview: new Date().toISOString(),
          reviewCount: 0,
          correctCount: 0,
          incorrectCount: 0,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ cards: [...state.cards, newCard] }));
      },
      
      updateCard: (id, card) => {
        set((state) => ({
          cards: state.cards.map((c) =>
            c.id === id ? { ...c, ...card } : c
          ),
        }));
      },
      
      deleteCard: (id) => {
        set((state) => ({
          cards: state.cards.filter((c) => c.id !== id),
        }));
      },
      
      reviewCard: (id, correct) => {
        const state = get();
        const card = state.cards.find((c) => c.id === id);
        if (!card) return;
        
        const newLevel = correct ? Math.min(card.level + 1, 6) : 0;
        const newStatus = newLevel >= 6 ? 'mastered' : correct ? 'learning' : 'learning';
        const nextReview = calculateNextReview(newLevel, correct);
        
        set((state) => ({
          cards: state.cards.map((c) =>
            c.id === id
              ? {
                  ...c,
                  level: newLevel,
                  status: newStatus,
                  nextReview,
                  reviewCount: c.reviewCount + 1,
                  correctCount: c.correctCount + (correct ? 1 : 0),
                  incorrectCount: c.incorrectCount + (correct ? 0 : 1),
                }
              : c
          ),
          stats: {
            ...state.stats,
            todayReviewed: state.stats.todayReviewed + 1,
            todayCorrect: state.stats.todayCorrect + (correct ? 1 : 0),
            todayIncorrect: state.stats.todayIncorrect + (correct ? 0 : 1),
          },
        }));
      },
      
      addLesson: (lesson) => {
        const newLesson: Lesson = {
          ...lesson,
          id: Date.now().toString(),
          completed: false,
          progress: 0,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ lessons: [...state.lessons, newLesson] }));
      },
      
      updateLesson: (id, lesson) => {
        set((state) => ({
          lessons: state.lessons.map((l) =>
            l.id === id ? { ...l, ...lesson } : l
          ),
        }));
      },
      
      deleteLesson: (id) => {
        set((state) => ({
          lessons: state.lessons.filter((l) => l.id !== id),
        }));
      },
      
      completeLesson: (id) => {
        set((state) => ({
          lessons: state.lessons.map((l) =>
            l.id === id ? { ...l, completed: true, progress: 100 } : l
          ),
        }));
      },
      
      updateSettings: (settings) => {
        set((state) => ({
          settings: { ...state.settings, ...settings },
        }));
      },
      
      getCardsByStatus: (status) => {
        const state = get();
        return state.cards.filter((c) => c.status === status);
      },
      
      getCardsByLanguage: (language) => {
        const state = get();
        return state.cards.filter((c) => c.language === language);
      },
      
      getDueCards: () => {
        const state = get();
        const now = new Date();
        return state.cards.filter((c) => new Date(c.nextReview) <= now);
      },
      
      getStats: () => {
        const state = get();
        const totalCards = state.cards.length;
        const masteredCards = state.cards.filter((c) => c.status === 'mastered').length;
        const learningCards = state.cards.filter((c) => c.status === 'learning').length;
        const newCards = state.cards.filter((c) => c.status === 'new').length;
        
        return {
          totalCards,
          masteredCards,
          learningCards,
          newCards,
          streakDays: state.stats.streakDays,
          todayReviewed: state.stats.todayReviewed,
          todayCorrect: state.stats.todayCorrect,
          todayIncorrect: state.stats.todayIncorrect,
          totalStudyTime: state.stats.totalStudyTime,
        };
      },
    }),
    {
      name: 'learn-language-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useLearnLanguageStore;
