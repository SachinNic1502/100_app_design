import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Draft {
  id: string;
  title: string;
  content: string;
  createdAt: number;
}

interface DraftStore {
  drafts: Draft[];
  addDraft: (draft: Draft) => void;
  updateDraft: (id: string, updates: Partial<Draft>) => void;
  deleteDraft: (id: string) => void;
}

export const useDraftStore = create<DraftStore>()(
  persist(
    (set) => ({
      drafts: [],
      addDraft: (draft) => set((state) => ({ drafts: [draft, ...state.drafts] })),
      updateDraft: (id, updates) => set((state) => ({
        drafts: state.drafts.map((d) => (d.id === id ? { ...d, ...updates } : d)),
      })),
      deleteDraft: (id) => set((state) => ({
        drafts: state.drafts.filter((d) => d.id !== id),
      })),
    }),
    {
      name: 'draft-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
