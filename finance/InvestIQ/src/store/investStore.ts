import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Course data interface
export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // in minutes
  lessonsCount: number;
  completedLessons: number;
  progress: number; // 0-100
  icon: string;
  color: string;
  instructor: string;
  rating: number;
}

// Lesson data interface
export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  content: string;
  type: 'video' | 'text' | 'quiz';
  duration: number; // in minutes
  order: number;
  isCompleted: boolean;
  icon: string;
}

// Quiz data interface
export interface Quiz {
  id: string;
  lessonId: string;
  courseId: string;
  title: string;
  questions: QuizQuestion[];
  passingScore: number;
  userScore?: number;
  isCompleted: boolean;
  completedAt?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// User progress interface
export interface UserProgress {
  totalCoursesEnrolled: number;
  totalCoursesCompleted: number;
  totalLessonsCompleted: number;
  totalQuizScore: number;
  learningStreak: number; // days
  lastLearningDate?: string;
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

// Initial courses data
const initialCourses: Course[] = [
  {
    id: '1',
    title: 'Stock Market Fundamentals',
    description: 'Learn the basics of stock market investing, including how stocks work, market indices, and trading strategies.',
    category: 'Stocks',
    level: 'beginner',
    duration: 120,
    lessonsCount: 8,
    completedLessons: 0,
    progress: 0,
    icon: '📈',
    color: '#10B981',
    instructor: 'John Smith',
    rating: 4.8,
  },
  {
    id: '2',
    title: 'ETFs and Index Funds',
    description: 'Understand Exchange Traded Funds and index funds, their benefits, and how to build a diversified portfolio.',
    category: 'ETFs',
    level: 'beginner',
    duration: 90,
    lessonsCount: 6,
    completedLessons: 0,
    progress: 0,
    icon: '📊',
    color: '#3B82F6',
    instructor: 'Sarah Johnson',
    rating: 4.9,
  },
  {
    id: '3',
    title: 'Technical Analysis Basics',
    description: 'Master chart patterns, indicators, and technical analysis techniques to make informed trading decisions.',
    category: 'Trading',
    level: 'intermediate',
    duration: 150,
    lessonsCount: 10,
    completedLessons: 0,
    progress: 0,
    icon: '📉',
    color: '#F59E0B',
    instructor: 'Mike Wilson',
    rating: 4.7,
  },
  {
    id: '4',
    title: 'Fundamental Analysis',
    description: 'Learn how to analyze company financials, valuation methods, and make long-term investment decisions.',
    category: 'Analysis',
    level: 'intermediate',
    duration: 180,
    lessonsCount: 12,
    completedLessons: 0,
    progress: 0,
    icon: '🔍',
    color: '#8B5CF6',
    instructor: 'Emily Davis',
    rating: 4.6,
  },
  {
    id: '5',
    title: 'Risk Management',
    description: 'Essential strategies for managing investment risk, portfolio diversification, and protecting your capital.',
    category: 'Risk',
    level: 'beginner',
    duration: 100,
    lessonsCount: 7,
    completedLessons: 0,
    progress: 0,
    icon: '🛡️',
    color: '#EF4444',
    instructor: 'David Brown',
    rating: 4.8,
  },
];

// Initial lessons data
const initialLessons: Lesson[] = [
  {
    id: '1-1',
    courseId: '1',
    title: 'Introduction to Stocks',
    description: 'Learn what stocks are and why companies issue them.',
    content: 'Stocks represent ownership in a company. When you buy a stock, you become a shareholder...',
    type: 'video',
    duration: 15,
    order: 1,
    isCompleted: false,
    icon: '📖',
  },
  {
    id: '1-2',
    courseId: '1',
    title: 'How Stock Markets Work',
    description: 'Understand the mechanics of stock exchanges and trading.',
    content: 'Stock markets are where buyers and sellers trade shares of publicly traded companies...',
    type: 'video',
    duration: 20,
    order: 2,
    isCompleted: false,
    icon: '🎥',
  },
  {
    id: '2-1',
    courseId: '2',
    title: 'What is an ETF?',
    description: 'Learn about Exchange Traded Funds and their structure.',
    content: 'An ETF is a type of investment fund that tracks an index, sector, or asset class...',
    type: 'text',
    duration: 10,
    order: 1,
    isCompleted: false,
    icon: '📄',
  },
];

// Initial quizzes data
const initialQuizzes: Quiz[] = [
  {
    id: 'q1-1',
    lessonId: '1-1',
    courseId: '1',
    title: 'Stocks Basics Quiz',
    passingScore: 70,
    isCompleted: false,
    questions: [
      {
        id: 'q1',
        question: 'What does a stock represent?',
        options: ['Debt in a company', 'Ownership in a company', 'A loan to the government', 'A type of insurance'],
        correctAnswer: 1,
        explanation: 'Stocks represent ownership shares in a company, giving shareholders a claim on the company\'s assets and earnings.',
      },
      {
        id: 'q2',
        question: 'What is the primary stock market in the US?',
        options: ['NASDAQ', 'NYSE', 'Both NASDAQ and NYSE', 'London Stock Exchange'],
        correctAnswer: 2,
        explanation: 'The US has two primary stock exchanges: NASDAQ and NYSE. Both are major markets where stocks are traded.',
      },
    ],
  },
];

// Initial achievements
const initialAchievements: Achievement[] = [
  {
    id: 'first-lesson',
    title: 'First Steps',
    description: 'Complete your first lesson',
    icon: '🎯',
  },
  {
    id: 'first-course',
    title: 'Course Complete',
    description: 'Complete your first course',
    icon: '🎓',
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    description: 'Score 100% on a quiz',
    icon: '🏆',
  },
  {
    id: 'week-streak',
    title: 'Week Warrior',
    description: '7-day learning streak',
    icon: '🔥',
  },
];

interface InvestStore {
  // State
  courses: Course[];
  lessons: Lesson[];
  quizzes: Quiz[];
  userProgress: UserProgress;
  currentCourse: Course | null;
  currentLesson: Lesson | null;

  // Computed values
  getCourseById: (id: string) => Course | undefined;
  getLessonById: (id: string) => Lesson | undefined;
  getLessonsByCourseId: (courseId: string) => Lesson[];
  getQuizByLessonId: (lessonId: string) => Quiz | undefined;
  getTotalProgress: () => number;
  getCompletedCourses: () => Course[];

  // Actions
  enrollInCourse: (courseId: string) => void;
  completeLesson: (lessonId: string) => void;
  completeQuiz: (quizId: string, score: number) => void;
  setCurrentCourse: (course: Course | null) => void;
  setCurrentLesson: (lesson: Lesson | null) => void;
  updateLearningStreak: () => void;
  unlockAchievement: (achievementId: string) => void;
}

const useInvestStore = create<InvestStore>()(
  persist(
    (set, get) => ({
      // Initial state
      courses: initialCourses,
      lessons: initialLessons,
      quizzes: initialQuizzes,
      userProgress: {
        totalCoursesEnrolled: 0,
        totalCoursesCompleted: 0,
        totalLessonsCompleted: 0,
        totalQuizScore: 0,
        learningStreak: 0,
        achievements: initialAchievements,
      },
      currentCourse: null,
      currentLesson: null,

      // Computed values
      getCourseById: (id) => {
        return get().courses.find((course) => course.id === id);
      },

      getLessonById: (id) => {
        return get().lessons.find((lesson) => lesson.id === id);
      },

      getLessonsByCourseId: (courseId) => {
        return get().lessons.filter((lesson) => lesson.courseId === courseId);
      },

      getQuizByLessonId: (lessonId) => {
        return get().quizzes.find((quiz) => quiz.lessonId === lessonId);
      },

      getTotalProgress: () => {
        const { courses } = get();
        if (courses.length === 0) return 0;
        const totalProgress = courses.reduce((sum, course) => sum + course.progress, 0);
        return Math.round(totalProgress / courses.length);
      },

      getCompletedCourses: () => {
        const { courses } = get();
        return courses.filter((course) => course.progress === 100);
      },

      // Actions
      enrollInCourse: (courseId) => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            totalCoursesEnrolled: state.userProgress.totalCoursesEnrolled + 1,
          },
        }));
      },

      completeLesson: (lessonId) => {
        set((state) => {
          const lesson = state.lessons.find((l) => l.id === lessonId);
          if (!lesson) return state;

          const updatedLessons = state.lessons.map((l) =>
            l.id === lessonId ? { ...l, isCompleted: true } : l
          );

          const course = state.courses.find((c) => c.id === lesson.courseId);
          const updatedCourses = course
            ? state.courses.map((c) => {
                if (c.id === lesson.courseId) {
                  const newCompletedLessons = c.completedLessons + 1;
                  const newProgress = Math.round((newCompletedLessons / c.lessonsCount) * 100);
                  return {
                    ...c,
                    completedLessons: newCompletedLessons,
                    progress: newProgress,
                  };
                }
                return c;
              })
            : state.courses;

          return {
            lessons: updatedLessons,
            courses: updatedCourses,
            userProgress: {
              ...state.userProgress,
              totalLessonsCompleted: state.userProgress.totalLessonsCompleted + 1,
            },
          };
        });
      },

      completeQuiz: (quizId, score) => {
        set((state) => {
          const updatedQuizzes = state.quizzes.map((quiz) =>
            quiz.id === quizId
              ? {
                  ...quiz,
                  userScore: score,
                  isCompleted: true,
                  completedAt: new Date().toISOString(),
                }
              : quiz
          );

          return {
            quizzes: updatedQuizzes,
            userProgress: {
              ...state.userProgress,
              totalQuizScore: state.userProgress.totalQuizScore + score,
            },
          };
        });
      },

      setCurrentCourse: (course) => {
        set({ currentCourse: course });
      },

      setCurrentLesson: (lesson) => {
        set({ currentLesson: lesson });
      },

      updateLearningStreak: () => {
        set((state) => {
          const today = new Date().toDateString();
          const lastLearningDate = state.userProgress.lastLearningDate;

          if (lastLearningDate === today) {
            return state; // Already learned today
          }

          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayString = yesterday.toDateString();

          const newStreak =
            lastLearningDate === yesterdayString
              ? state.userProgress.learningStreak + 1
              : 1;

          return {
            userProgress: {
              ...state.userProgress,
              learningStreak: newStreak,
              lastLearningDate: today,
            },
          };
        });
      },

      unlockAchievement: (achievementId) => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            achievements: state.userProgress.achievements.map((achievement) =>
              achievement.id === achievementId
                ? { ...achievement, unlockedAt: new Date().toISOString() }
                : achievement
            ),
          },
        }));
      },
    }),
    {
      name: 'invest-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useInvestStore;
