import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CalcHistory {
  id: string;
  expression: string;
  result: string;
  timestamp: string;
}

interface CalcStore {
  display: string;
  expression: string;
  history: CalcHistory[];
  
  // Actions
  append: (val: string) => void;
  clear: () => void;
  deleteLast: () => void;
  calculate: () => void;
  clearHistory: () => void;
}

export const useCalcStore = create<CalcStore>()(
  persist(
    (set) => ({
      display: '0',
      expression: '',
      history: [],

      append: (val) => set((state) => {
        const isOperator = ['+', '-', '×', '÷', '%'].includes(val);
        const lastChar = state.expression.slice(-1);
        const isLastOperator = ['+', '-', '×', '÷', '%'].includes(lastChar);

        // Prevent double operators
        if (isOperator && isLastOperator) {
           return { expression: state.expression.slice(0, -1) + val };
        }

        // Handle initial zero
        if (state.expression === '' && !isOperator) {
           return { expression: val, display: val };
        }

        const nextExpr = state.expression + val;
        return { 
          expression: nextExpr,
          display: isOperator ? state.display : (state.display === '0' || isLastOperator ? val : state.display + val)
        };
      }),

      clear: () => set({ display: '0', expression: '' }),

      deleteLast: () => set((state) => {
        if (state.expression.length <= 1) return { display: '0', expression: '' };
        const nextExpr = state.expression.slice(0, -1);
        return { expression: nextExpr, display: nextExpr.split(/[\+\-×÷%]/).pop() || '0' };
      }),

      calculate: () => set((state) => {
        if (!state.expression) return state;
        
        try {
          // Standardize for JS eval
          const sanitizedExpr = state.expression
            .replace(/×/g, '*')
            .replace(/÷/g, '/');
          
          const result = eval(sanitizedExpr);
          const resultStr = Number.isInteger(result) ? result.toString() : result.toFixed(6).replace(/\.?0+$/, '');

          const newEntry: CalcHistory = {
            id: Date.now().toString(),
            expression: state.expression,
            result: resultStr,
            timestamp: new Date().toISOString()
          };

          return {
            display: resultStr,
            expression: resultStr,
            history: [newEntry, ...state.history].slice(0, 50)
          };
        } catch (e) {
          return { display: 'Error', expression: '' };
        }
      }),

      clearHistory: () => set({ history: [] })
    }),
    {
      name: 'calcswift-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
