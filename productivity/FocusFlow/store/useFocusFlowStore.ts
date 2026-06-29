import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SoundItem {
  id: string;
  name: string;
  icon: string;
  volume: number;
  isActive: boolean;
  category?: 'work' | 'relax' | 'both';
}

export interface Preset {
  id: string;
  name: string;
  sounds: { id: string; volume: number; isActive: boolean }[];
}

export type PomodoroMode = 'work' | 'shortBreak' | 'longBreak';

interface FocusFlowState {
  sounds: SoundItem[];
  presets: Preset[];
  isTimerRunning: boolean;
  duration: number;
  activePresetId: string | null;
  
  // Pomodoro
  isPomodoroEnabled: boolean;
  currentPomodoroMode: PomodoroMode;
  sessionCount: number;
  
  isSessionComplete: boolean;
  
  // Actions
  toggleSound: (id: string) => void;
  updateVolume: (id: string, volume: number) => void;
  saveCurrentAsPreset: (name: string) => void;
  applyPreset: (presetId: string) => void;
  deletePreset: (presetId: string) => void;
  setTimer: (seconds: number) => void;
  toggleTimer: () => void;
  togglePomodoro: () => void;
  skipSession: () => void;
  stopAllSounds: () => void;
  resetTimer: () => void;
  dismissSessionComplete: () => void;
  tick: () => void;
}




const DEFAULT_SOUNDS: SoundItem[] = [
  { id: 'rain', name: 'Gentle Rain', icon: 'cloud-rain', volume: 0.5, isActive: false, category: 'both' },
  { id: 'waves', name: 'Ocean Waves', icon: 'waves', volume: 0.5, isActive: false, category: 'relax' },
  { id: 'forest', name: 'Forest Birds', icon: 'leaf', volume: 0.5, isActive: false, category: 'both' },
  { id: 'fire', name: 'Crackling Fire', icon: 'flame', volume: 0.5, isActive: false, category: 'relax' },
  { id: 'wind', name: 'White Noise', icon: 'wind', volume: 0.5, isActive: false, category: 'work' },
  { id: 'cafe', name: 'Paris Cafe', icon: 'coffee', volume: 0.5, isActive: false, category: 'work' },
  { id: 'night', name: 'Summer Night', icon: 'moon', volume: 0.5, isActive: false, category: 'relax' },
  { id: 'keyboard', name: 'Keyboard', icon: 'keyboard', volume: 0.5, isActive: false, category: 'work' },
  { id: 'library', name: 'Library', icon: 'book', volume: 0.5, isActive: false, category: 'work' },
  { id: 'chimes', name: 'Wind Chimes', icon: 'bell', volume: 0.5, isActive: false, category: 'relax' },
];


const POMODORO_TIMES = {
  work: 1500, // 25 min
  shortBreak: 300, // 5 min
  longBreak: 900 // 15 min
};


export const useFocusFlowStore = create<FocusFlowState>()(
  persist(
    (set, _get) => ({
      sounds: DEFAULT_SOUNDS,
      presets: [],
      isTimerRunning: false,
      duration: 1500, // 25 mins default
      activePresetId: null,

      // Pomodoro
      isPomodoroEnabled: false,
      currentPomodoroMode: 'work',
      sessionCount: 0,
      isSessionComplete: false,

      toggleSound: (id: string) => set((state: FocusFlowState) => ({
        sounds: state.sounds.map(s => 
          s.id === id ? { ...s, isActive: !s.isActive } : s
        )
      })),

      updateVolume: (id: string, volume: number) => set((state: FocusFlowState) => ({
        sounds: state.sounds.map(s => 
          s.id === id ? { ...s, volume } : s
        )
      })),

      saveCurrentAsPreset: (name: string) => set((state: FocusFlowState) => {
        const newPreset: Preset = {
          id: Math.random().toString(36).substring(7),
          name,
          sounds: state.sounds.map(({ id, volume, isActive }) => ({ id, volume, isActive })),
        };
        return { presets: [...state.presets, newPreset] };
      }),

      applyPreset: (presetId: string) => set((state: FocusFlowState) => {
        const preset = state.presets.find(p => p.id === presetId);
        if (!preset) return state;
        
        const updatedSounds = state.sounds.map(s => {
          const presetSound = preset.sounds.find(ps => ps.id === s.id);
          return presetSound ? { ...s, ...presetSound } : s;
        });

        return { 
          sounds: updatedSounds, 
          activePresetId: presetId,
          isTimerRunning: true,
          isSessionComplete: false
        };
      }),


      deletePreset: (presetId: string) => set((state: FocusFlowState) => ({
        presets: state.presets.filter(p => p.id !== presetId),
        activePresetId: state.activePresetId === presetId ? null : state.activePresetId
      })),

      setTimer: (seconds: number) => set({ duration: seconds }),
      
      toggleTimer: () => set((state: FocusFlowState) => ({ isTimerRunning: !state.isTimerRunning, isSessionComplete: false })),

      togglePomodoro: () => set((state: FocusFlowState) => {
        const enabled = !state.isPomodoroEnabled;
        return { 
          isPomodoroEnabled: enabled,
          duration: enabled ? POMODORO_TIMES.work : state.duration,
          currentPomodoroMode: enabled ? 'work' : state.currentPomodoroMode,
          isSessionComplete: false
        };
      }),

      skipSession: () => set((state: FocusFlowState) => {
        if (!state.isPomodoroEnabled) return state;
        
        let nextMode: PomodoroMode = 'work';
        let nextSessionCount = state.sessionCount;

        if (state.currentPomodoroMode === 'work') {
          nextSessionCount++;
          nextMode = nextSessionCount % 4 === 0 ? 'longBreak' : 'shortBreak';
        } else {
          nextMode = 'work';
        }

        return {
          currentPomodoroMode: nextMode,
          duration: POMODORO_TIMES[nextMode],
          sessionCount: nextSessionCount,
          isTimerRunning: false,
          isSessionComplete: false
        };
      }),

      stopAllSounds: () => set((state: FocusFlowState) => ({
        sounds: state.sounds.map(s => ({ ...s, isActive: false }))
      })),

      resetTimer: () => set((state: FocusFlowState) => ({
        isTimerRunning: false,
        duration: state.isPomodoroEnabled ? POMODORO_TIMES[state.currentPomodoroMode] : 1500,
        isSessionComplete: false
      })),

      dismissSessionComplete: () => set({ isSessionComplete: false }),

      tick: () => set((state: FocusFlowState) => {
        if (!state.isTimerRunning) return state;
        
        if (state.duration <= 0) {
          // Timer finished
          const updatedSounds = state.sounds.map(s => ({ ...s, isActive: false }));

          if (state.isPomodoroEnabled) {
            let nextMode: PomodoroMode = 'work';
            let nextSessionCount = state.sessionCount;

            if (state.currentPomodoroMode === 'work') {
              nextSessionCount++;
              nextMode = nextSessionCount % 4 === 0 ? 'longBreak' : 'shortBreak';
            } else {
              nextMode = 'work';
            }

            return {
              currentPomodoroMode: nextMode,
              duration: POMODORO_TIMES[nextMode],
              sessionCount: nextSessionCount,
              isTimerRunning: false,
              sounds: updatedSounds,
              isSessionComplete: true
            };
          }
          return { isTimerRunning: false, sounds: updatedSounds, isSessionComplete: true };
        }

        return { duration: state.duration - 1 };
      }),


    }),

    {
      name: 'focus-flow-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);


