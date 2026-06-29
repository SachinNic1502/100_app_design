import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Scan {
  id: string;
  uri: string;
  name: string;
  date: string;
  size: string;
  type: 'pdf' | 'image';
  tags: string[];
  ocrText?: string;
}

interface ScanSwiftState {
  scans: Scan[];
  addScan: (scan: Scan) => void;
  removeScan: (id: string) => void;
  updateScan: (id: string, updates: Partial<Scan>) => void;
  clearScans: () => void;
}

export const useScanSwiftStore = create<ScanSwiftState>()(
  persist(
    (set) => ({
      scans: [],
      addScan: (scan) => set((state) => ({ scans: [scan, ...state.scans] })),
      removeScan: (id) => set((state) => ({ scans: state.scans.filter((s) => s.id !== id) })),
      updateScan: (id, updates) =>
        set((state) => ({
          scans: state.scans.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        })),
      clearScans: () => set({ scans: [] }),
    }),
    {
      name: 'scanswift-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
