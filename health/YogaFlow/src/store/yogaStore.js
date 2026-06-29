import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const YOGA_POSES = [
  {
    id: 'mountain',
    name: 'Mountain Pose',
    sanskrit: 'Tadasana',
    category: 'standing',
    level: 'beginner',
    duration: 60,
    benefits: ['Improves posture', 'Strengthens legs', 'Increases awareness'],
    instructions: [
      'Stand with feet together, arms at sides',
      'Ground through feet, lift arches',
      'Engage leg muscles, lift kneecaps',
      'Lengthen tailbone down, lift chest',
      'Shoulders relaxed, arms active',
      'Crown of head reaching up',
      'Hold for 30-60 seconds, breathing deeply'
    ],
    icon: '⛰️',
    image: 'https://www.yogajournal.com/.image/t_share/MTQ2Mjg1NzY4MDQ3OTU1NzA3/mountain-pose-1.jpg',
  },
  {
    id: 'tree',
    name: 'Tree Pose',
    sanskrit: 'Vrksasana',
    category: 'balancing',
    level: 'beginner',
    duration: 60,
    benefits: ['Improves balance', 'Strengthens ankles', 'Focuses mind'],
    instructions: [
      'Stand in mountain pose',
      'Shift weight to left foot',
      'Place right foot on inner left thigh',
      'Avoid placing on knee joint',
      'Bring hands to heart center',
      'Focus on a fixed point ahead',
      'Hold for 30-60 seconds, switch sides'
    ],
    icon: '🌳',
    image: 'https://www.yogajournal.com/.image/t_share/MTQ2Mjg1NzY4MDQ3OTU1NzAz/tree-pose-1.jpg',
  },
  {
    id: 'warrior1',
    name: 'Warrior I',
    sanskrit: 'Virabhadrasana I',
    category: 'standing',
    level: 'beginner',
    duration: 60,
    benefits: ['Strengthens legs', 'Opens hips', 'Builds stamina'],
    instructions: [
      'Step left foot back 3-4 feet',
      'Right foot forward, left foot turned 45°',
      'Bend right knee to 90°',
      'Hips square to front',
      'Arms reach overhead, palms together',
      'Shoulders relaxed away from ears',
      'Hold for 30-60 seconds, switch sides'
    ],
    icon: '⚔️',
    image: 'https://www.yogajournal.com/.image/t_share/MTQ2Mjg1NzY4MDQ3OTU1NzA3/warrior-i-pose-1.jpg',
  },
  {
    id: 'warrior2',
    name: 'Warrior II',
    sanskrit: 'Virabhadrasana II',
    category: 'standing',
    level: 'beginner',
    duration: 60,
    benefits: ['Strengthens legs', 'Opens chest', 'Improves focus'],
    instructions: [
      'From Warrior I, open hips to side',
      'Arms parallel to floor, palms down',
      'Gaze over right fingertips',
      'Right knee bent over ankle',
      'Left leg straight, strong',
      'Hold for 30-60 seconds, switch sides'
    ],
    icon: '🗡️',
    image: 'https://www.yogajournal.com/.image/t_share/MTQ2Mjg1NzY4MDQ3OTU1NzA3/warrior-ii-pose-1.jpg',
  },
  {
    id: 'triangle',
    name: 'Triangle Pose',
    sanskrit: 'Trikonasana',
    category: 'standing',
    level: 'beginner',
    duration: 60,
    benefits: ['Stretches hamstrings', 'Opens hips', 'Strengthens legs'],
    instructions: [
      'Wide stance, feet 3-4 feet apart',
      'Right foot forward, left foot turned in',
      'Hinge at right hip, reach forward',
      'Bring right hand to shin/ankle/block',
      'Left arm reaches to ceiling',
      'Chest opens, gaze up or forward',
      'Hold for 30-60 seconds, switch sides'
    ],
    icon: '🔺',
    image: 'https://www.yogajournal.com/.image/t_share/MTQ2Mjg1NzY4MDQ3OTU1NzAz/triangle-pose-1.jpg',
  },
  {
    id: 'child',
    name: 'Child\'s Pose',
    sanskrit: 'Balasana',
    category: 'resting',
    level: 'beginner',
    duration: 120,
    benefits: ['Relaxes back', 'Calms mind', 'Gentle stretch'],
    instructions: [
      'Kneel on mat, big toes touching',
      'Knees hip-width or wider',
      'Fold forward, rest forehead on mat',
      'Arms extended forward or alongside body',
      'Breathe deeply into back body',
      'Relax completely, surrender weight',
      'Hold for 1-3 minutes or as needed'
    ],
    icon: '👶',
  },
  {
    id: 'cobra',
    name: 'Cobra Pose',
    sanskrit: 'Bhujangasana',
    category: 'backbends',
    level: 'beginner',
    duration: 45,
    benefits: ['Strengthens back', 'Opens chest', 'Improves posture'],
    instructions: [
      'Lie on stomach, hands under shoulders',
      'Elbows close to body',
      'Inhale, lift chest off mat',
      'Keep pelvis on floor',
      'Shoulders away from ears',
      'Gaze forward or slightly up',
      'Hold for 15-30 seconds, breathing'
    ],
    icon: '🐍',
  },
  {
    id: 'downward',
    name: 'Downward Dog',
    sanskrit: 'Adho Mukha Svanasana',
    category: 'inversions',
    level: 'beginner',
    duration: 60,
    benefits: ['Full body stretch', 'Strengthens arms', 'Calms mind'],
    instructions: [
      'From hands and knees, tuck toes',
      'Lift hips up and back',
      'Create inverted V shape',
      'Press hands firmly, spread fingers',
      'Heels reach toward floor',
      'Head between upper arms',
      'Hold for 30-60 seconds, breathing'
    ],
    icon: '🐕',
  },
  {
    id: 'catcow',
    name: 'Cat-Cow',
    sanskrit: 'Marjaryasana-Bitilasana',
    category: 'warmup',
    level: 'beginner',
    duration: 60,
    benefits: ['Spinal flexibility', 'Warms up spine', 'Connects breath'],
    instructions: [
      'Start on hands and knees',
      'Inhale, drop belly, lift chest (Cow)',
      'Exhale, round spine, tuck chin (Cat)',
      'Flow between poses with breath',
      'Move slowly and mindfully',
      'Continue for 8-10 rounds',
      'Return to neutral spine'
    ],
    icon: '🐈',
  },
  {
    id: 'lotus',
    name: 'Lotus Pose',
    sanskrit: 'Padmasana',
    category: 'seated',
    level: 'advanced',
    duration: 300,
    benefits: ['Meditation pose', 'Opens hips', 'Calms mind'],
    instructions: [
      'Sit with legs extended',
      'Bend right knee, place foot on left thigh',
      'Bend left knee, place foot on right thigh',
      'Spine straight, shoulders relaxed',
      'Hands on knees, palms up',
      'Close eyes, focus on breath',
      'Hold for meditation practice'
    ],
    icon: '🪷',
  },
];

const SESSIONS = [
  {
    id: 'morning-flow',
    name: 'Morning Flow',
    description: 'Gentle wake-up sequence',
    duration: 15,
    level: 'beginner',
    poses: ['catcow', 'downward', 'warrior1', 'warrior2', 'child'],
    icon: '🌅',
  },
  {
    id: 'evening-stretch',
    name: 'Evening Stretch',
    description: 'Relaxing bedtime routine',
    duration: 20,
    level: 'beginner',
    poses: ['child', 'cobra', 'downward', 'triangle', 'child'],
    icon: '🌆',
  },
  {
    id: 'core-strength',
    name: 'Core Strength',
    description: 'Build core stability',
    duration: 25,
    level: 'intermediate',
    poses: ['downward', 'plank', 'cobra', 'warrior1', 'triangle'],
    icon: '💪',
  },
  {
    id: 'balance-focus',
    name: 'Balance Focus',
    description: 'Improve balance and focus',
    duration: 20,
    level: 'intermediate',
    poses: ['mountain', 'tree', 'warrior3', 'triangle'],
    icon: '⚖️',
  },
];

export const useYogaStore = create(
  persist(
    (set, get) => ({
      // Current session
      currentSession: null,
      currentPose: null,
      sessionProgress: 0,
      isSessionActive: false,
      sessionTimer: 0,
      
      // History
      sessionHistory: [],
      poseHistory: [],
      favoritePoses: [],
      
      // Stats
      totalSessions: 0,
      totalTime: 0,
      currentStreak: 0,
      longestStreak: 0,
      weeklyGoal: 3,
      
      // User preferences
      preferredLevel: 'beginner',
      reminderEnabled: true,
      reminderTime: '07:00',
      
      // Start session
      startSession: (sessionId) => {
        const session = SESSIONS.find(s => s.id === sessionId);
        if (!session) return;
        
        set({
          currentSession: session,
          currentPose: session.poses[0],
          sessionProgress: 0,
          isSessionActive: true,
          sessionTimer: 0,
        });
      },
      
      // Next pose in session
      nextPose: () => {
        const { currentSession, sessionProgress } = get();
        if (!currentSession) return;
        
        const nextIndex = sessionProgress + 1;
        if (nextIndex < currentSession.poses.length) {
          set({
            currentPose: currentSession.poses[nextIndex],
            sessionProgress: nextIndex,
          });
        } else {
          // Session complete
          get().completeSession();
        }
      },
      
      // Previous pose in session
      previousPose: () => {
        const { currentSession, sessionProgress } = get();
        if (!currentSession || sessionProgress === 0) return;
        
        const prevIndex = sessionProgress - 1;
        set({
          currentPose: currentSession.poses[prevIndex],
          sessionProgress: prevIndex,
        });
      },
      
      // Complete session
      completeSession: () => {
        const { currentSession, sessionTimer } = get();
        if (!currentSession) return;
        
        const sessionEntry = {
          ...currentSession,
          completedAt: new Date().toISOString(),
          actualDuration: sessionTimer,
          id: Date.now(),
        };
        
        set((state) => ({
          sessionHistory: [...state.sessionHistory, sessionEntry],
          totalSessions: state.totalSessions + 1,
          totalTime: state.totalTime + sessionTimer,
          currentSession: null,
          currentPose: null,
          sessionProgress: 0,
          isSessionActive: false,
          sessionTimer: 0,
        }));
        
        get().updateStreak();
      },
      
      // Stop session
      stopSession: () => {
        set({
          currentSession: null,
          currentPose: null,
          sessionProgress: 0,
          isSessionActive: false,
          sessionTimer: 0,
        });
      },
      
      // Update session timer
      updateTimer: () => {
        if (get().isSessionActive) {
          set((state) => ({ sessionTimer: state.sessionTimer + 1 }));
        }
      },
      
      // Toggle favorite pose
      toggleFavoritePose: (poseId) => {
        set((state) => ({
          favoritePoses: state.favoritePoses.includes(poseId)
            ? state.favoritePoses.filter(id => id !== poseId)
            : [...state.favoritePoses, poseId],
        }));
      },
      
      // Update streak
      updateStreak: () => {
        const { sessionHistory } = get();
        if (sessionHistory.length === 0) {
          set({ currentStreak: 0 });
          return;
        }
        
        const uniqueDates = [...new Set(sessionHistory.map(h => new Date(h.completedAt).toDateString()))];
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
      },
      
      // Get weekly stats
      getWeeklyStats: () => {
        const { sessionHistory } = get();
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        
        const weekSessions = sessionHistory.filter(h => new Date(h.completedAt) >= weekAgo);
        
        return {
          sessions: weekSessions.length,
          totalTime: weekSessions.reduce((acc, s) => acc + s.actualDuration, 0),
          days: [...new Set(weekSessions.map(s => new Date(s.completedAt).toDateString()))].length,
        };
      },
      
      // Get pose by ID
      getPose: (poseId) => {
        return YOGA_POSES.find(p => p.id === poseId);
      },
      
      // Get poses by category
      getPosesByCategory: (category) => {
        return YOGA_POSES.filter(p => p.category === category);
      },
      
      // Get poses by level
      getPosesByLevel: (level) => {
        return YOGA_POSES.filter(p => p.level === level);
      },
      
      // Set preferences
      setPreferredLevel: (level) => set({ preferredLevel: level }),
      setWeeklyGoal: (goal) => set({ weeklyGoal: goal }),
      toggleReminder: () => set((state) => ({ reminderEnabled: !state.reminderEnabled })),
      setReminderTime: (time) => set({ reminderTime: time }),
    }),
    {
      name: 'yogaflow-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export { YOGA_POSES, SESSIONS };
