import { create } from 'zustand';

export const useMeditationStore = create((set, get) => ({
  // Current Session State
  isPlaying: false,
  isPaused: false,
  currentSession: null,
  currentTime: 0,
  duration: 300, // 5 minutes default
  
  // Breathing State
  breathingPhase: 'inhale', // inhale, hold, exhale, rest
  breathingCycle: 0,
  
  // User Stats
  totalSessions: 0,
  totalMinutes: 0,
  currentStreak: 0,
  longestStreak: 0,
  
  // Sessions History
  sessions: [],
  favorites: [],
  
  // Settings
  selectedSound: 'rain',
  selectedDuration: 300,
  reminderEnabled: true,
  reminderTime: '09:00',
  
  // Actions
  startSession: (sessionData) => {
    set({
      isPlaying: true,
      isPaused: false,
      currentSession: sessionData,
      currentTime: 0,
      breathingPhase: 'inhale',
      breathingCycle: 0,
    });
  },
  
  pauseSession: () => {
    set({ isPaused: true });
  },
  
  resumeSession: () => {
    set({ isPaused: false });
  },
  
  stopSession: () => {
    const { currentTime, currentSession } = get();
    
    if (currentTime > 30) { // Only count sessions longer than 30 seconds
      const session = {
        id: Date.now(),
        date: new Date().toISOString(),
        duration: currentTime,
        type: currentSession?.type || 'mindfulness',
        sound: currentSession?.sound || 'rain',
        completed: true,
      };
      
      set(state => ({
        sessions: [session, ...state.sessions],
        totalSessions: state.totalSessions + 1,
        totalMinutes: state.totalMinutes + Math.floor(currentTime / 60),
        currentStreak: state.currentStreak + 1,
        longestStreak: Math.max(state.longestStreak, state.currentStreak + 1),
      }));
    }
    
    set({
      isPlaying: false,
      isPaused: false,
      currentSession: null,
      currentTime: 0,
      breathingPhase: 'inhale',
      breathingCycle: 0,
    });
  },
  
  updateTimer: () => {
    const { isPlaying, isPaused, currentTime, duration } = get();
    
    if (isPlaying && !isPaused && currentTime < duration) {
      set({ currentTime: currentTime + 1 });
    } else if (currentTime >= duration) {
      get().stopSession();
    }
  },
  
  updateBreathingPhase: () => {
    const phases = ['inhale', 'hold', 'exhale', 'rest'];
    const { breathingPhase, breathingCycle } = get();
    
    const currentPhaseIndex = phases.indexOf(breathingPhase);
    const nextPhaseIndex = (currentPhaseIndex + 1) % phases.length;
    
    if (nextPhaseIndex === 0) {
      set({ 
        breathingPhase: phases[nextPhaseIndex],
        breathingCycle: breathingCycle + 1 
      });
    } else {
      set({ breathingPhase: phases[nextPhaseIndex] });
    }
  },
  
  setDuration: (duration) => set({ duration }),
  
  setSound: (sound) => set({ selectedSound: sound }),
  
  toggleFavorite: (sessionId) => {
    set(state => ({
      favorites: state.favorites.includes(sessionId)
        ? state.favorites.filter(id => id !== sessionId)
        : [...state.favorites, sessionId]
    }));
  },
  
  setReminder: (enabled, time) => set({
    reminderEnabled: enabled,
    reminderTime: time || get().reminderTime,
  }),
  
  // Stats
  getWeeklyStats: () => {
    const { sessions } = get();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weeklySessions = sessions.filter(
      session => new Date(session.date) >= oneWeekAgo
    );
    
    return {
      sessions: weeklySessions.length,
      minutes: weeklySessions.reduce((total, session) => total + Math.floor(session.duration / 60), 0),
      averageDuration: weeklySessions.length > 0 
        ? Math.floor(weeklySessions.reduce((total, session) => total + session.duration, 0) / weeklySessions.length / 60)
        : 0,
    };
  },
  
  getMonthlyStats: () => {
    const { sessions } = get();
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    
    const monthlySessions = sessions.filter(
      session => new Date(session.date) >= oneMonthAgo
    );
    
    return {
      sessions: monthlySessions.length,
      minutes: monthlySessions.reduce((total, session) => total + Math.floor(session.duration / 60), 0),
      streak: get().currentStreak,
    };
  },
}));
