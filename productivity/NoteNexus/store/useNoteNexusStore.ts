import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  lastModified: string;
  category: string;
  isPinned?: boolean;
}

interface NoteNexusState {
  notes: Note[];
  searchQuery: string;
  
  // Actions
  addNote: (note: Omit<Note, 'id' | 'lastModified'>) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  togglePin: (id: string) => void;
  setSearchQuery: (query: string) => void;
  getFilteredNotes: () => Note[];
}

export const useNoteNexusStore = create<NoteNexusState>()(
  persist(
    (set, get) => ({
      notes: [
        {
          id: '1',
          title: 'Developer Profile: Sachin Rathod 👨‍💻',
          content: '# Sachin Rathod\nCreative Software Architect specializing in high-end mobile experiences.\n\n- **Focus**: UI/UX, Performance, and Agentic AI.\n- **Vision**: Building the next 100 disruptive apps.\n- **Status**: #Active',
          tags: ['profile', 'developer', 'sachin'],
          lastModified: new Date().toISOString(),
          category: 'Personal',
          isPinned: true
        },
        {
          id: '2',
          title: 'Productivity Suite Roadmap 🚀',
          content: 'Currently building the **Productivity & Utility** branch of the 100 App Challenge.\n\n- [x] ZenTask\n- [x] FocusFlow\n- [x] NoteNexus\n- [ ] HabitHero\n\nScale: #ScaleUp #Productivity',
          tags: ['roadmap', 'sachin', '100apps'],
          lastModified: new Date().toISOString(),
          category: 'Work',
          isPinned: true
        },
        {
          id: '3',
          title: 'NoteNexus Architecture 🧠',
          content: 'Built using **Expo Router**, **Zustand**, and **NativeWind (Tailwind)**.\n\n- Semantic Linking: #ConceptMapping\n- Zen Editor: #DistractionFree\n- Performance: #FirstClass',
          tags: ['tech', 'architecture', 'nexus'],
          lastModified: new Date().toISOString(),
          category: 'Tech',
          isPinned: false
        }
      ],

      searchQuery: '',

      addNote: (noteData) => set((state) => ({
        notes: [
          ...state.notes,
          {
            ...noteData,
            id: Math.random().toString(36).substring(7),
            lastModified: new Date().toISOString(),
          }
        ]
      })),

      updateNote: (id, updates) => set((state) => ({
        notes: state.notes.map((n) => 
          n.id === id ? { ...n, ...updates, lastModified: new Date().toISOString() } : n
        )
      })),

      deleteNote: (id) => set((state) => ({
        notes: state.notes.filter((n) => n.id !== id)
      })),

      togglePin: (id) => set((state) => ({
        notes: state.notes.map((n) => 
          n.id === id ? { ...n, isPinned: !n.isPinned } : n
        )
      })),

      setSearchQuery: (query) => set({ searchQuery: query }),

      getFilteredNotes: () => {
        const { notes, searchQuery } = get();
        if (!searchQuery) return notes.sort((a,b) => (a.isPinned === b.isPinned ? 0 : a.isPinned ? -1 : 1));
        
        const q = searchQuery.toLowerCase();
        return notes.filter(n => 
          n.title.toLowerCase().includes(q) || 
          n.content.toLowerCase().includes(q) ||
          n.tags.some(t => t.toLowerCase().includes(q))
        );
      }
    }),
    {
      name: 'note-nexus-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
