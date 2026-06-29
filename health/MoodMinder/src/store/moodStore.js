import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MOODS = {
  amazing: { value: 5, label: 'Amazing', emoji: '🤩', color: '#10B981' },
  good: { value: 4, label: 'Good', emoji: '😊', color: '#84CC16' },
  okay: { value: 3, label: 'Okay', emoji: '😐', color: '#F59E0B' },
  bad: { value: 2, label: 'Bad', emoji: '😔', color: '#F97316' },
  terrible: { value: 1, label: 'Terrible', emoji: '😢', color: '#EF4444' },
};

const EMOTIONS = [
  { id: 'happy', label: 'Happy', emoji: '😄' },
  { id: 'calm', label: 'Calm', emoji: '😌' },
  { id: 'grateful', label: 'Grateful', emoji: '🙏' },
  { id: 'excited', label: 'Excited', emoji: '🤗' },
  { id: 'anxious', label: 'Anxious', emoji: '😰' },
  { id: 'sad', label: 'Sad', emoji: '😢' },
  { id: 'angry', label: 'Angry', emoji: '😠' },
  { id: 'tired', label: 'Tired', emoji: '😴' },
  { id: 'stressed', label: 'Stressed', emoji: '😫' },
  { id: 'lonely', label: 'Lonely', emoji: '🥺' },
];

const ACTIVITIES = [
  { id: 'exercise', label: 'Exercise', emoji: '🏃' },
  { id: 'sleep', label: 'Good Sleep', emoji: '😴' },
  { id: 'work', label: 'Work', emoji: '💼' },
  { id: 'social', label: 'Social', emoji: '👥' },
  { id: 'hobby', label: 'Hobby', emoji: '🎨' },
  { id: 'nature', label: 'Nature', emoji: '🌲' },
  { id: 'music', label: 'Music', emoji: '🎵' },
  { id: 'reading', label: 'Reading', emoji: '📚' },
  { id: 'meditation', label: 'Meditation', emoji: '🧘' },
];

export const useMoodStore = create(
  persist(
    (set, get) => ({
      // Today's mood
      todayMood: null,
      todayEmotions: [],
      todayNote: '',
      todayActivities: [],
      
      // History
      moodHistory: [],
      
      // Streaks
      currentStreak: 0,
      longestStreak: 0,
      
      // Settings
      reminderEnabled: true,
      reminderTime: '20:00',
      
      // Set today's mood
      setMood: (moodKey) => {
        const today = new Date().toISOString();
        const moodData = { 
          mood: moodKey, 
          timestamp: today,
          emotions: get().todayEmotions,
          note: get().todayNote,
          activities: get().todayActivities,
        };
        
        set((state) => ({
          todayMood: moodKey,
          moodHistory: [...state.moodHistory.filter(h => 
            new Date(h.timestamp).toDateString() !== new Date().toDateString()
          ), moodData],
        }));
        
        get().updateStreak();
      },
      
      // Add/remove emotion
      toggleEmotion: (emotionId) => {
        set((state) => ({
          todayEmotions: state.todayEmotions.includes(emotionId)
            ? state.todayEmotions.filter(e => e !== emotionId)
            : [...state.todayEmotions, emotionId],
        }));
      },
      
      // Set note
      setNote: (note) => set({ todayNote: note }),
      
      // Toggle activity
      toggleActivity: (activityId) => {
        set((state) => ({
          todayActivities: state.todayActivities.includes(activityId)
            ? state.todayActivities.filter(a => a !== activityId)
            : [...state.todayActivities, activityId],
        }));
      },
      
      // Update streak
      updateStreak: () => {
        const { moodHistory } = get();
        if (moodHistory.length === 0) {
          set({ currentStreak: 0 });
          return;
        }
        
        // Sort by date
        const sorted = [...moodHistory].sort((a, b) => 
          new Date(b.timestamp) - new Date(a.timestamp)
        );
        
        let streak = 0;
        let currentDate = new Date();
        
        for (const entry of sorted) {
          const entryDate = new Date(entry.timestamp);
          const diffDays = Math.floor((currentDate - entryDate) / (1000 * 60 * 60 * 24));
          
          if (diffDays === 0 || diffDays === streak) {
            streak++;
            currentDate = entryDate;
          } else {
            break;
          }
        }
        
        set((state) => ({
          currentStreak: streak,
          longestStreak: Math.max(streak, state.longestStreak),
        }));
      },
      
      // Get mood for specific date
      getMoodForDate: (date) => {
        const { moodHistory } = get();
        const targetDate = new Date(date).toDateString();
        return moodHistory.find(h => new Date(h.timestamp).toDateString() === targetDate);
      },
      
      // Get weekly stats
      getWeeklyStats: () => {
        const { moodHistory } = get();
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        
        const weeklyData = moodHistory.filter(h => new Date(h.timestamp) >= weekAgo);
        
        if (weeklyData.length === 0) return { avg: 0, mostCommon: null, entries: 0 };
        
        const sum = weeklyData.reduce((acc, h) => acc + MOODS[h.mood].value, 0);
        const avg = sum / weeklyData.length;
        
        // Find most common mood
        const moodCounts = {};
        weeklyData.forEach(h => {
          moodCounts[h.mood] = (moodCounts[h.mood] || 0) + 1;
        });
        const mostCommon = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
        
        return { avg: avg.toFixed(1), mostCommon, entries: weeklyData.length };
      },
      
      // Get monthly stats
      getMonthlyStats: () => {
        const { moodHistory } = get();
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        
        const monthlyData = moodHistory.filter(h => new Date(h.timestamp) >= monthAgo);
        
        if (monthlyData.length === 0) return { avg: 0, entries: 0, trend: 'neutral' };
        
        const sum = monthlyData.reduce((acc, h) => acc + MOODS[h.mood].value, 0);
        const avg = sum / monthlyData.length;
        
        // Calculate trend (compare first half vs second half)
        const mid = Math.floor(monthlyData.length / 2);
        const firstHalf = monthlyData.slice(0, mid);
        const secondHalf = monthlyData.slice(mid);
        
        const firstAvg = firstHalf.reduce((acc, h) => acc + MOODS[h.mood].value, 0) / firstHalf.length || 0;
        const secondAvg = secondHalf.reduce((acc, h) => acc + MOODS[h.mood].value, 0) / secondHalf.length || 0;
        
        const trend = secondAvg > firstAvg ? 'improving' : secondAvg < firstAvg ? 'declining' : 'stable';
        
        return { avg: avg.toFixed(1), entries: monthlyData.length, trend };
      },
      
      // Check if mood logged today
      isLoggedToday: () => {
        const { todayMood } = get();
        return todayMood !== null;
      },
      
      // Clear today's data (for testing)
      clearToday: () => {
        set({
          todayMood: null,
          todayEmotions: [],
          todayNote: '',
          todayActivities: [],
        });
      },
      
      // Toggle reminder
      toggleReminder: () => set((state) => ({ reminderEnabled: !state.reminderEnabled })),
      setReminderTime: (time) => set({ reminderTime: time }),
    }),
    {
      name: 'moodminder-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export { MOODS, EMOTIONS, ACTIVITIES };
