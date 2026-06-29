import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface TimeEntry {
  id: string;
  projectId: string;
  projectName: string;
  duration: number; // in seconds
  createdAt: number;
}

export interface Project {
  id: string;
  name: string;
  color: string;
  totalTime: number;
}

interface TimeStore {
  activeEntry: {
    projectId: string;
    startTime: number | null;
  } | null;
  projects: Project[];
  logs: TimeEntry[];
  
  // Actions
  startTimer: (projectId: string) => void;
  stopTimer: () => void;
  addProject: (name: string, color: string) => void;
  deleteLog: (id: string) => void;
  clearAll: () => void;
}

const DEFAULT_PROJECTS: Project[] = [
  { id: '1', name: 'Product Engineering', color: '#0EA5E9', totalTime: 0 },
  { id: '2', name: 'UI/UX Design Flow', color: '#8B5CF6', totalTime: 0 },
  { id: '3', name: 'Strategic Planning', color: '#10B981', totalTime: 0 },
  { id: '4', name: 'Client Synthesis', color: '#F43F5E', totalTime: 0 },
];

export const useTimeStore = create<TimeStore>()(
  persist(
    (set, get) => ({
      activeEntry: null,
      projects: DEFAULT_PROJECTS,
      logs: [],

      startTimer: (projectId) => {
        set({
          activeEntry: {
            projectId,
            startTime: Date.now(),
          }
        });
      },

      stopTimer: () => {
        const { activeEntry, projects, logs } = get();
        if (!activeEntry || !activeEntry.startTime) return;

        const duration = Math.floor((Date.now() - activeEntry.startTime) / 1000);
        const project = projects.find(p => p.id === activeEntry.projectId);

        if (duration > 0 && project) {
          const newEntry: TimeEntry = {
            id: Date.now().toString(),
            projectId: activeEntry.projectId,
            projectName: project.name,
            duration,
            createdAt: Date.now(),
          };

          const updatedProjects = projects.map(p => 
            p.id === activeEntry.projectId 
              ? { ...p, totalTime: p.totalTime + duration }
              : p
          );

          set({
            logs: [newEntry, ...logs].slice(0, 100), // Keep last 100 logs
            projects: updatedProjects,
            activeEntry: null,
          });
        } else {
          set({ activeEntry: null });
        }
      },

      addProject: (name, color) => {
        const newProject: Project = {
          id: Date.now().toString(),
          name,
          color,
          totalTime: 0,
        };
        set({ projects: [...get().projects, newProject] });
      },

      deleteLog: (id) => {
        const { logs, projects } = get();
        const logToDelete = logs.find(l => l.id === id);
        if (!logToDelete) return;

        const updatedProjects = projects.map(p => 
          p.id === logToDelete.projectId 
            ? { ...p, totalTime: Math.max(0, p.totalTime - logToDelete.duration) }
            : p
        );

        set({
          logs: logs.filter(l => l.id !== id),
          projects: updatedProjects
        });
      },

      clearAll: () => set({ logs: [], activeEntry: null, projects: DEFAULT_PROJECTS }),
    }),
    {
      name: 'timetrax-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
