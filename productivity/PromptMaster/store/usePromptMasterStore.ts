import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Prompt {
  id: string;
  title: string;
  category: string;
  content: string; // "Create a {{topic}} about {{detail}}"
  variables: string[]; // ["topic", "detail"]
  lastUsed: string;
  isFavorite: boolean;
}

interface PromptStore {
  prompts: Prompt[];
  addPrompt: (prompt: Prompt) => void;
  removePrompt: (id: string) => void;
  toggleFavorite: (id: string) => void;
  updatePrompt: (id: string, updates: Partial<Prompt>) => void;
}

const DEFAULT_PROMPTS: Prompt[] = [
  {
    id: '1',
    title: 'Code Refactoring Engine',
    category: 'Engineering',
    content: "Refactor the following {{language}} code for better readability and performance. Ensure it follows {{style_guide}} principles:\n\n```{{language}}\n{{code}}\n```",
    variables: ['language', 'style_guide', 'code'],
    lastUsed: '2026-03-22',
    isFavorite: true
  },
  {
    id: '2',
    title: 'Creative Marketing Hook',
    category: 'Marketing',
    content: "Generate 5 viral marketing hooks for a {{product_type}} that targets {{audience}}. The tone should be {{tone}}.",
    variables: ['product_type', 'audience', 'tone'],
    lastUsed: '2026-03-21',
    isFavorite: false
  }
];

export const usePromptMasterStore = create<PromptStore>()(
  persist(
    (set) => ({
      prompts: DEFAULT_PROMPTS,
      addPrompt: (prompt) => set((state) => ({ prompts: [prompt, ...state.prompts] })),
      removePrompt: (id) => set((state) => ({ prompts: state.prompts.filter((p) => p.id !== id) })),
      toggleFavorite: (id) => set((state) => ({
        prompts: state.prompts.map((p) => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p)
      })),
      updatePrompt: (id, updates) => set((state) => ({
        prompts: state.prompts.map((p) => p.id === id ? { ...p, ...updates } : p)
      })),
    }),
    {
      name: 'promptmaster-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
