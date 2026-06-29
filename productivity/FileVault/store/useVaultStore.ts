import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type FileType = 'image' | 'video' | 'pdf' | 'doc' | 'archive';

export interface VaultFile {
  id: string;
  name: string;
  type: FileType;
  size: string;
  createdAt: number;
  uri?: string;
}

interface VaultStore {
  isLocked: boolean;
  files: VaultFile[];
  setLocked: (locked: boolean) => void;
  addFile: (file: VaultFile) => void;
  deleteFile: (id: string) => void;
}

export const useVaultStore = create<VaultStore>()(
  persist(
    (set) => ({
      isLocked: true,
      files: [
        { id: '1', name: 'Identity_Backup.pdf', type: 'pdf', size: '2.4 MB', createdAt: Date.now() - 86400000 },
        { id: '2', name: 'Private_Key_Archive', type: 'archive', size: '15 KB', createdAt: Date.now() - 172800000 },
        { id: '3', name: 'Passport_Scan.jpg', type: 'image', size: '1.1 MB', createdAt: Date.now() - 259200000 },
      ],
      setLocked: (locked) => set({ isLocked: locked }),
      addFile: (file) => set((state) => ({ files: [file, ...state.files] })),
      deleteFile: (id) => set((state) => ({
        files: state.files.filter((f) => f.id !== id),
      })),
    }),
    {
      name: 'vault-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
