import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface MeetingSummary {
  decisions: string[];
  actionItems: string[];
  keyHighlights: string[];
  minutes: string;
}

export interface Meeting {
  id: string;
  title: string;
  date: number;
  duration: string;
  uri: string;
  summary?: MeetingSummary;
  isTranscribing?: boolean;
}

interface MeetingStore {
  meetings: Meeting[];
  isRecording: boolean;
  addMeeting: (meeting: Meeting) => void;
  deleteMeeting: (id: string) => void;
  setRecording: (status: boolean) => void;
  updateMeeting: (id: string, updates: Partial<Meeting>) => void;
}

export const useMeetingStore = create<MeetingStore>()(
  persist(
    (set) => ({
      meetings: [
        {
          id: '1',
          title: 'Quarterly Product Sync',
          date: Date.now() - 86400000,
          duration: '45:12',
          uri: '',
          summary: {
             decisions: ['Approved Roadmap Q3', 'Unified Design Token System'],
             actionItems: ['Update Tailwind Config', 'Refine Biometric Auth'],
             keyHighlights: ['Record attendance', 'Stakeholder approval confirmed'],
             minutes: 'Long discussion on design consistency and responsive layouts.'
          }
        },
        {
          id: '2',
          title: 'Design Critique: FileVault',
          date: Date.now() - 172800000,
          duration: '22:05',
          uri: '',
          summary: {
             decisions: ['Agreed on centripetal layout', 'Standardized gap tokens'],
             actionItems: ['Optimize Grid spacing', 'Integrate Document picker'],
             keyHighlights: ['Haptic feedback feedback' as any, 'Shimmer vs Skeleton debate'],
             minutes: 'Focused on accessibility and premium motion design.'
          }
        }
      ],
      isRecording: false,
      addMeeting: (meeting) => set((state) => ({ meetings: [meeting, ...state.meetings] })),
      deleteMeeting: (id) => set((state) => ({
        meetings: state.meetings.filter((m) => m.id !== id),
      })),
      setRecording: (status) => set({ isRecording: status }),
      updateMeeting: (id, updates) => set((state) => ({
        meetings: state.meetings.map((m) => m.id === id ? { ...m, ...updates } : m)
      })),
    }),
    {
      name: 'meeting-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
