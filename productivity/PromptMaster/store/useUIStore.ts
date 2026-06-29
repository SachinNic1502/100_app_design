import { create } from 'zustand';

interface UIStore {
  activeModal: string | null;
  setActiveModal: (id: string | null) => void;
  isLoading: boolean;
  setIsLoading: (status: boolean) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  activeModal: null,
  setActiveModal: (id) => set({ activeModal: id }),
  isLoading: false,
  setIsLoading: (status) => set({ isLoading: status }),
}));
