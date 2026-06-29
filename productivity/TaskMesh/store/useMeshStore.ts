import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface MeshNode {
  id: string;
  label: string;
  category: 'Strategic' | 'Operational' | 'Technical' | 'Creative';
  status: 'Pending' | 'Active' | 'Blocked' | 'Completed';
  x: number;
  y: number;
  priority: 1 | 2 | 3;
}

export interface MeshLink {
  source: string;
  target: string;
}

interface MeshStore {
  nodes: MeshNode[];
  links: MeshLink[];
  selectedNodeId: string | null;
  addNode: (node: MeshNode) => void;
  updateNodePos: (id: string, x: number, y: number) => void;
  addLink: (source: string, target: string) => void;
  setSelectedNode: (id: string | null) => void;
  deleteNode: (id: string) => void;
}

export const useMeshStore = create<MeshStore>()(
  persist(
    (set) => ({
      nodes: [
        { id: '1', label: 'Suite Roadmap', category: 'Strategic', status: 'Completed', x: 200, y: 200, priority: 1 },
        { id: '2', label: 'Graph Engine', category: 'Technical', status: 'Active', x: 400, y: 300, priority: 2 },
        { id: '3', label: 'Node Physics', category: 'Technical', status: 'Pending', x: 350, y: 450, priority: 2 },
        { id: '4', label: 'Visual Glow', category: 'Creative', status: 'Active', x: 550, y: 250, priority: 3 },
        { id: '5', label: 'User Feedback', category: 'Operational', status: 'Pending', x: 150, y: 400, priority: 1 },
      ],
      links: [
        { source: '1', target: '2' },
        { source: '2', target: '3' },
        { source: '2', target: '4' },
        { source: '1', target: '5' },
      ],
      selectedNodeId: null,
      addNode: (node) => set((state) => ({ nodes: [...state.nodes, node] })),
      updateNodePos: (id, x, y) => set((state) => ({
        nodes: state.nodes.map((n) => n.id === id ? { ...n, x, y } : n)
      })),
      addLink: (source, target) => set((state) => ({
        links: [...state.links, { source, target }]
      })),
      setSelectedNode: (id) => set({ selectedNodeId: id }),
      deleteNode: (id) => set((state) => ({
        nodes: state.nodes.filter((n) => n.id !== id),
        links: state.links.filter((l) => l.source !== id && l.target !== id)
      })),
    }),
    {
      name: 'mesh-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
