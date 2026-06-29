import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  focusTimeSpent: number; // in seconds
  createdAt: number;
}

interface ZenTaskState {
  tasks: Task[];
  totalFocusTime: number; 
  totalTasksCompleted: number; // Life-time total
  addTask: (title: string) => void;
  completeTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateFocusTime: (id: string, seconds: number) => void;
  clearCompleted: () => void;
}

export const useZenTaskStore = create<ZenTaskState>()(
  persist(
    (set) => ({
      tasks: [],
      totalFocusTime: 0,
      totalTasksCompleted: 0,
      
      addTask: (title) => set((state) => ({
        tasks: [
          ...state.tasks, 
          {
            id: Date.now().toString(),
            title,
            isCompleted: false,
            focusTimeSpent: 0,
            createdAt: Date.now()
          }
        ]
      })),
      
      completeTask: (id) => set((state) => ({
        totalTasksCompleted: state.totalTasksCompleted + 1,
        tasks: state.tasks.map(task => 
          task.id === id ? { ...task, isCompleted: true } : task
        )
      })),
      
      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(task => task.id !== id)
      })),
      
      updateFocusTime: (id, seconds) => set((state) => ({
        totalFocusTime: state.totalFocusTime + seconds,
        tasks: state.tasks.map(task => 
          task.id === id ? { ...task, focusTimeSpent: task.focusTimeSpent + seconds } : task
        )
      })),

      clearCompleted: () => set((state) => ({
        tasks: state.tasks.filter(task => !task.isCompleted)
      })),
    }),
    {
      name: 'zentask-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
