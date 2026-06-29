import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface DigestItem {
  id: string;
  category: 'Tech' | 'Science' | 'Business' | 'World' | 'Weather' | 'Schedule';
  title: string;
  summary: string;
  time: string;
  readTime: string;
  isRead: boolean;
}

interface DigestStore {
  items: DigestItem[];
  isLoading: boolean;
  lastUpdated: number;
  setItems: (items: DigestItem[]) => void;
  markAsRead: (id: string) => void;
  refreshDigest: () => void;
}

export const useDigestStore = create<DigestStore>()(
  persist(
    (set) => ({
      items: [
        {
          id: '1',
          category: 'Weather',
          title: 'Sunny with Mild Breezes',
          summary: 'High of 72°F, Low of 58°F. Perfect morning for a walk before your first sync.',
          time: '7:00 AM',
          readTime: '1m read',
          isRead: false
        },
        {
          id: '2',
          category: 'Schedule',
          title: 'Upcoming: Project 14/15 Kickoff',
          summary: 'Your next major milestone is scheduled for 10:30 AM in the design lab.',
          time: '8:30 AM',
          readTime: '2m read',
          isRead: false
        },
        {
          id: '3',
          category: 'Tech',
          title: 'Neural Matrix 5.0 Released',
          summary: 'The latest iteration of the AI framework promises 40% efficiency gains in low-latency environments.',
          time: '9:00 AM',
          readTime: '4m read',
          isRead: false
        },
        {
          id: '4',
          category: 'Business',
          title: 'Market Surge in Tech Sector',
          summary: 'Indices show a bullish trend following the latest hardware breakthroughs in silicon photonics.',
          time: '9:15 AM',
          readTime: '3m read',
          isRead: false
        }
      ],
      isLoading: false,
      lastUpdated: Date.now(),
      setItems: (items) => set({ items, lastUpdated: Date.now() }),
      markAsRead: (id) => set((state) => ({
        items: state.items.map((item) => item.id === id ? { ...item, isRead: true } : item)
      })),
      refreshDigest: () => {
        set({ isLoading: true });
        // Simulated network delay
        setTimeout(() => {
          set({ isLoading: false, lastUpdated: Date.now() });
        }, 1500);
      }
    }),
    {
      name: 'digest-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
