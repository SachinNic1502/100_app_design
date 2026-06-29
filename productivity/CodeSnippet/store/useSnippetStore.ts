import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type CodeSnippet = {
  id: string;
  title: string;
  code: string;
  language: string;
  tags: string[];
  createdAt: number;
  isFavorite: boolean;
};

interface SnippetState {
  snippets: CodeSnippet[];
  addSnippet: (title: string, code: string, language: string, tags: string[]) => void;
  deleteSnippet: (id: string) => void;
  toggleFavorite: (id: string) => void;
  updateSnippet: (id: string, updates: Partial<CodeSnippet>) => void;
}

export const useSnippetStore = create<SnippetState>()(
  persist(
    (set) => ({
      snippets: [
        {
          id: '1',
          title: 'Expo Router Push',
          code: "import { useRouter } from 'expo-router';\n\nconst router = useRouter();\nrouter.push('/details');",
          language: 'typescript',
          tags: ['expo', 'navigation'],
          createdAt: Date.now(),
          isFavorite: true,
        },
        {
          id: '2',
          title: 'Zustand Counter Store',
          code: "import { create } from 'zustand';\n\nconst useStore = create((set) => ({\n  count: 0,\n  inc: () => set((state) => ({ count: state.count + 1 })),\n}));",
          language: 'javascript',
          tags: ['state', 'zustand'],
          createdAt: Date.now() - 86400000,
          isFavorite: false,
        }
      ],
      addSnippet: (title: string, code: string, language: string, tags: string[]) => set((state: SnippetState) => ({
        snippets: [
          {
            id: Date.now().toString(),
            title,
            code,
            language: language.toLowerCase(),
            tags,
            createdAt: Date.now(),
            isFavorite: false,
          },
          ...state.snippets,
        ],
      })),
      deleteSnippet: (id: string) => set((state: SnippetState) => ({
        snippets: state.snippets.filter((s: CodeSnippet) => s.id !== id),
      })),
      toggleFavorite: (id: string) => set((state: SnippetState) => ({
        snippets: state.snippets.map((s: CodeSnippet) => 
          s.id === id ? { ...s, isFavorite: !s.isFavorite } : s
        ),
      })),
      updateSnippet: (id: string, updates: Partial<CodeSnippet>) => set((state: SnippetState) => ({
        snippets: state.snippets.map((s: CodeSnippet) => 
          s.id === id ? { ...s, ...updates } : s
        ),
      })),
    }),
    {
      name: 'codesnippet-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
