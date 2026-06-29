import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Node {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
}

export interface Connection {
  id: string;
  fromId: string;
  toId: string;
}

export interface MindMap {
  id: string;
  title: string;
  nodes: Node[];
  connections: Connection[];
  lastUsed: string;
}

interface MindMapStore {
  maps: MindMap[];
  addMap: (title: string, startNodeText?: string) => string;
  deleteMap: (id: string) => void;
  updateNode: (mapId: string, nodeId: string, updates: Partial<Node>) => void;
  addNode: (mapId: string, x: number, y: number) => string;
  deleteNode: (mapId: string, nodeId: string) => void;
  addConnection: (mapId: string, fromId: string, toId: string) => void;
  deleteConnection: (mapId: string, connId: string) => void;
}

export const useMindMapStore = create<MindMapStore>()(
  persist(
    (set) => ({
      maps: [
        {
          id: '1',
          title: 'Product Launch Hub',
          nodes: [
            { id: 'n1', text: 'Core MVP', x: 200, y: 200, color: '#2563EB' },
            { id: 'n2', text: 'Market Research', x: 450, y: 100, color: '#7C3AED' },
            { id: 'n3', text: 'Beta Testing', x: 450, y: 300, color: '#059669' },
            { id: 'n4', text: 'PR Strategy', x: 700, y: 200, color: '#D97706' }
          ],
          connections: [
            { id: 'c1', fromId: 'n1', toId: 'n2' },
            { id: 'c2', fromId: 'n1', toId: 'n3' },
            { id: 'c3', fromId: 'n2', toId: 'n4' }
          ],
          lastUsed: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Brand Growth Strategy',
          nodes: [
            { id: 'n1', text: 'Brand Identity', x: 300, y: 150, color: '#E11D48' },
            { id: 'n2', text: 'Logo & Colors', x: 550, y: 50, color: '#2563EB' },
            { id: 'n3', text: 'Voice & Tone', x: 550, y: 250, color: '#7C3AED' }
          ],
          connections: [
            { id: 'c1', fromId: 'n1', toId: 'n2' },
            { id: 'c2', fromId: 'n1', toId: 'n3' }
          ],
          lastUsed: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: '3',
          title: 'App Engineering Map',
          nodes: [
            { id: 'n1', text: 'System Core', x: 400, y: 200, color: '#0F172A' },
            { id: 'n2', text: 'Supabase DB', x: 650, y: 100, color: '#059669' },
            { id: 'n3', text: 'Edge Functions', x: 650, y: 300, color: '#D97706' }
          ],
          connections: [
            { id: 'c1', fromId: 'n1', toId: 'n2' },
            { id: 'c2', fromId: 'n1', toId: 'n3' }
          ],
          lastUsed: new Date(Date.now() - 172800000).toISOString()
        },
        {
          id: '4',
          title: 'Team Expansion HQ',
          nodes: [
            { id: 'n1', text: 'Hiring Q4', x: 250, y: 100, color: '#7C3AED' },
            { id: 'n2', text: 'Dev Lead', x: 500, y: 50, color: '#2563EB' },
            { id: 'n3', text: 'UX Designer', x: 500, y: 150, color: '#E11D48' }
          ],
          connections: [
            { id: 'c1', fromId: 'n1', toId: 'n2' },
            { id: 'c2', fromId: 'n1', toId: 'n3' }
          ],
          lastUsed: new Date(Date.now() - 259200000).toISOString()
        },
        {
          id: '5',
          title: 'Logic Audit 2024',
          nodes: [
            { id: 'n1', text: 'Security Audit', x: 150, y: 200, color: '#059669' },
            { id: 'n2', text: 'Firewall Up', x: 400, y: 150, color: '#2563EB' },
            { id: 'n3', text: 'Key Rotation', x: 400, y: 250, color: '#D97706' }
          ],
          connections: [
            { id: 'c1', fromId: 'n1', toId: 'n2' },
            { id: 'c2', fromId: 'n1', toId: 'n3' }
          ],
          lastUsed: new Date(Date.now() - 345600000).toISOString()
        }
      ],
      addMap: (title, startNodeText = 'Primary Brainstorm') => {
        const id = Date.now().toString();
        set((state) => ({
          maps: [
            { id, title, nodes: [{ id: 'n1', text: startNodeText, x: 200, y: 200, color: '#2563EB' }], connections: [], lastUsed: new Date().toISOString() },
            ...state.maps
          ]
        }));
        return id;
      },
      deleteMap: (id) => set((state) => ({ maps: state.maps.filter((m) => m.id !== id) })),
      addNode: (mapId, x, y) => {
        const nodeId = `n-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
        set((state) => ({
          maps: state.maps.map((m) => 
            m.id === mapId 
              ? { ...m, nodes: [...m.nodes, { id: nodeId, text: 'New Node', x, y, color: '#2563EB' }] }
              : m
          )
        }));
        return nodeId;
      },
      updateNode: (mapId, nodeId, updates) => set((state) => ({
        maps: state.maps.map((m) => 
          m.id === mapId 
            ? { ...m, nodes: m.nodes.map((n) => n.id === nodeId ? { ...n, ...updates } : n) }
            : m
        )
      })),
      deleteNode: (mapId, nodeId) => set((state) => ({
        maps: state.maps.map((m) => 
          m.id === mapId 
            ? { ...m, 
                nodes: m.nodes.filter((n) => n.id !== nodeId),
                connections: m.connections.filter((c) => c.fromId !== nodeId && c.toId !== nodeId)
              }
            : m
        )
      })),
      addConnection: (mapId, fromId, toId) => set((state) => {
        const map = state.maps.find(m => m.id === mapId);
        if (!map) return state;
        
        // Prevent duplicate connections (A -> B)
        const exists = map.connections.some(c => 
          (c.fromId === fromId && c.toId === toId) || 
          (c.fromId === toId && c.toId === fromId)
        );
        if (exists) return state;

        return {
          maps: state.maps.map((m) => 
            m.id === mapId 
              ? { ...m, connections: [...m.connections, { id: `${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, fromId, toId }] }
              : m
          )
        };
      }),
      deleteConnection: (mapId, connId) => set((state) => ({
        maps: state.maps.map((m) => 
          m.id === mapId ? { ...m, connections: m.connections.filter((c) => c.id !== connId) } : m
        )
      })),
    }),
    {
      name: 'mindmappro-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
