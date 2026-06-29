import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Income types
export type IncomeType = 'salary' | 'freelance' | 'consulting' | 'other';

export interface Income {
  id: string;
  type: IncomeType;
  source: string;
  amount: number;
  date: string;
  isGross: boolean;
  taxWithheld: number;
  notes?: string;
}

// Deduction categories
export type DeductionCategory = 'business' | 'travel' | 'equipment' | 'software' | 'home' | 'education' | 'health' | 'other';

export interface Deduction {
  id: string;
  category: DeductionCategory;
  name: string;
  amount: number;
  date: string;
  isRecurring: boolean;
  frequency?: 'monthly' | 'quarterly' | 'annually';
  notes?: string;
}

// Tax settings
export interface TaxSettings {
  taxRate: number;
  selfEmploymentTaxRate: number;
  estimatedQuarterlyPayments: number;
  filingStatus: 'single' | 'married' | 'head_of_household';
  taxYear: number;
}

// Computed tax estimate
export interface TaxEstimate {
  totalIncome: number;
  totalDeductions: number;
  taxableIncome: number;
  estimatedTax: number;
  taxWithheld: number;
  remainingTax: number;
  quarterlyPayment: number;
}

interface TaxTallyState {
  incomes: Income[];
  deductions: Deduction[];
  settings: TaxSettings;
  
  // Actions
  addIncome: (income: Omit<Income, 'id'>) => void;
  updateIncome: (id: string, income: Partial<Income>) => void;
  deleteIncome: (id: string) => void;
  
  addDeduction: (deduction: Omit<Deduction, 'id'>) => void;
  updateDeduction: (id: string, deduction: Partial<Deduction>) => void;
  deleteDeduction: (id: string) => void;
  
  updateSettings: (settings: Partial<TaxSettings>) => void;
  
  // Computed selectors
  getTotalIncome: () => number;
  getTotalDeductions: () => number;
  getTaxEstimate: () => TaxEstimate;
}

const defaultSettings: TaxSettings = {
  taxRate: 0.22,
  selfEmploymentTaxRate: 0.153,
  estimatedQuarterlyPayments: 0,
  filingStatus: 'single',
  taxYear: new Date().getFullYear(),
};

const useTaxTallyStore = create<TaxTallyState>()(
  persist(
    (set, get) => ({
      incomes: [],
      deductions: [],
      settings: defaultSettings,
      
      addIncome: (income) => {
        const newIncome: Income = {
          ...income,
          id: Date.now().toString(),
        };
        set((state) => ({ incomes: [...state.incomes, newIncome] }));
      },
      
      updateIncome: (id, income) => {
        set((state) => ({
          incomes: state.incomes.map((inc) =>
            inc.id === id ? { ...inc, ...income } : inc
          ),
        }));
      },
      
      deleteIncome: (id) => {
        set((state) => ({
          incomes: state.incomes.filter((inc) => inc.id !== id),
        }));
      },
      
      addDeduction: (deduction) => {
        const newDeduction: Deduction = {
          ...deduction,
          id: Date.now().toString(),
        };
        set((state) => ({ deductions: [...state.deductions, newDeduction] }));
      },
      
      updateDeduction: (id, deduction) => {
        set((state) => ({
          deductions: state.deductions.map((ded) =>
            ded.id === id ? { ...ded, ...deduction } : ded
          ),
        }));
      },
      
      deleteDeduction: (id) => {
        set((state) => ({
          deductions: state.deductions.filter((ded) => ded.id !== id),
        }));
      },
      
      updateSettings: (settings) => {
        set((state) => ({
          settings: { ...state.settings, ...settings },
        }));
      },
      
      getTotalIncome: () => {
        const state = get();
        return state.incomes.reduce((sum, inc) => sum + inc.amount, 0);
      },
      
      getTotalDeductions: () => {
        const state = get();
        return state.deductions.reduce((sum, ded) => sum + ded.amount, 0);
      },
      
      getTaxEstimate: () => {
        const state = get();
        const totalIncome = state.incomes.reduce((sum, inc) => sum + inc.amount, 0);
        const totalDeductions = state.deductions.reduce((sum, ded) => sum + ded.amount, 0);
        const taxableIncome = Math.max(0, totalIncome - totalDeductions);
        const estimatedTax = taxableIncome * state.settings.taxRate;
        const taxWithheld = state.incomes.reduce((sum, inc) => sum + (inc.taxWithheld || 0), 0);
        const remainingTax = Math.max(0, estimatedTax - taxWithheld);
        const quarterlyPayment = remainingTax / 4;
        
        return {
          totalIncome,
          totalDeductions,
          taxableIncome,
          estimatedTax,
          taxWithheld,
          remainingTax,
          quarterlyPayment,
        };
      },
    }),
    {
      name: 'tax-tally-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useTaxTallyStore;
