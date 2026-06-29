import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Expense Category types
export type ExpenseCategory = 
  | 'food'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'healthcare'
  | 'education'
  | 'utilities'
  | 'other';

// Receipt data interface
export interface Receipt {
  id: string;
  imageUri: string;
  merchant: string;
  amount: number;
  currency: string;
  date: string;
  category: ExpenseCategory;
  isTaxDeductible: boolean;
  notes?: string;
  items?: ReceiptItem[];
  createdAt: string;
  updatedAt: string;
}

// Receipt Item interface (for itemized receipts)
export interface ReceiptItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  category: ExpenseCategory;
}

// Tax Report interface
export interface TaxReport {
  id: string;
  year: number;
  period: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'annual';
  totalExpenses: number;
  taxDeductibleExpenses: number;
  categoryBreakdown: Record<ExpenseCategory, number>;
  receiptCount: number;
  generatedAt: string;
}

// Analytics interface
export interface Analytics {
  totalReceipts: number;
  totalExpenses: number;
  taxDeductibleTotal: number;
  monthlyAverage: number;
  topCategory: ExpenseCategory;
  recentReceipts: Receipt[];
}

interface ReceiptRollStore {
  // State
  receipts: Receipt[];
  taxReports: TaxReport[];
  analytics: Analytics;
  
  // Actions
  addReceipt: (receipt: Omit<Receipt, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateReceipt: (id: string, receipt: Partial<Receipt>) => void;
  deleteReceipt: (id: string) => void;
  getReceipt: (id: string) => Receipt | undefined;
  
  // Tax Report actions
  generateTaxReport: (year: number, period: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'annual') => TaxReport;
  deleteTaxReport: (id: string) => void;
  
  // Analytics
  calculateAnalytics: () => void;
}

export const useReceiptRollStore = create<ReceiptRollStore>()(
  persist(
    (set, get) => ({
      // Initial State
      receipts: [],
      taxReports: [],
      analytics: {
        totalReceipts: 0,
        totalExpenses: 0,
        taxDeductibleTotal: 0,
        monthlyAverage: 0,
        topCategory: 'other',
        recentReceipts: [],
      },
      
      // Add Receipt
      addReceipt: (receipt) => {
        const newReceipt: Receipt = {
          ...receipt,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          receipts: [...state.receipts, newReceipt],
        }));
        
        get().calculateAnalytics();
      },
      
      // Update Receipt
      updateReceipt: (id, updates) => {
        set((state) => ({
          receipts: state.receipts.map((receipt) =>
            receipt.id === id
              ? { ...receipt, ...updates, updatedAt: new Date().toISOString() }
              : receipt
          ),
        }));
        
        get().calculateAnalytics();
      },
      
      // Delete Receipt
      deleteReceipt: (id) => {
        set((state) => ({
          receipts: state.receipts.filter((receipt) => receipt.id !== id),
        }));
        
        get().calculateAnalytics();
      },
      
      // Get Receipt
      getReceipt: (id) => {
        return get().receipts.find((receipt) => receipt.id === id);
      },
      
      // Generate Tax Report
      generateTaxReport: (year, period) => {
        const { receipts } = get();
        
        // Filter receipts by year and period
        const filteredReceipts = receipts.filter((receipt) => {
          const receiptDate = new Date(receipt.date);
          const receiptYear = receiptDate.getFullYear();
          
          if (receiptYear !== year) return false;
          
          if (period === 'annual') return true;
          
          const month = receiptDate.getMonth();
          if (period === 'Q1') return month >= 0 && month <= 2;
          if (period === 'Q2') return month >= 3 && month <= 5;
          if (period === 'Q3') return month >= 6 && month <= 8;
          if (period === 'Q4') return month >= 9 && month <= 11;
          
          return false;
        });
        
        // Calculate totals
        const totalExpenses = filteredReceipts.reduce((sum, r) => sum + r.amount, 0);
        const taxDeductibleExpenses = filteredReceipts
          .filter((r) => r.isTaxDeductible)
          .reduce((sum, r) => sum + r.amount, 0);
        
        // Category breakdown
        const categoryBreakdown: Record<ExpenseCategory, number> = {
          food: 0,
          transport: 0,
          shopping: 0,
          entertainment: 0,
          healthcare: 0,
          education: 0,
          utilities: 0,
          other: 0,
        };
        
        filteredReceipts.forEach((receipt) => {
          categoryBreakdown[receipt.category] += receipt.amount;
        });
        
        const report: TaxReport = {
          id: Date.now().toString(),
          year,
          period,
          totalExpenses,
          taxDeductibleExpenses,
          categoryBreakdown,
          receiptCount: filteredReceipts.length,
          generatedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          taxReports: [...state.taxReports, report],
        }));
        
        return report;
      },
      
      // Delete Tax Report
      deleteTaxReport: (id) => {
        set((state) => ({
          taxReports: state.taxReports.filter((report) => report.id !== id),
        }));
      },
      
      // Calculate Analytics
      calculateAnalytics: () => {
        const { receipts } = get();
        
        if (receipts.length === 0) {
          set({
            analytics: {
              totalReceipts: 0,
              totalExpenses: 0,
              taxDeductibleTotal: 0,
              monthlyAverage: 0,
              topCategory: 'other',
              recentReceipts: [],
            },
          });
          return;
        }
        
        const totalExpenses = receipts.reduce((sum, r) => sum + r.amount, 0);
        const taxDeductibleTotal = receipts
          .filter((r) => r.isTaxDeductible)
          .reduce((sum, r) => sum + r.amount, 0);
        
        // Calculate category totals
        const categoryTotals: Record<ExpenseCategory, number> = {
          food: 0,
          transport: 0,
          shopping: 0,
          entertainment: 0,
          healthcare: 0,
          education: 0,
          utilities: 0,
          other: 0,
        };
        
        receipts.forEach((receipt) => {
          categoryTotals[receipt.category] += receipt.amount;
        });
        
        // Find top category
        const topCategory = Object.entries(categoryTotals).reduce((a, b) =>
          b[1] > a[1] ? b : a
        )[0] as ExpenseCategory;
        
        // Calculate monthly average (last 6 months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
        
        const recentReceipts = receipts.filter(
          (r) => new Date(r.date) >= sixMonthsAgo
        );
        
        const monthlyAverage =
          recentReceipts.length > 0
            ? recentReceipts.reduce((sum, r) => sum + r.amount, 0) / 6
            : 0;
        
        set({
          analytics: {
            totalReceipts: receipts.length,
            totalExpenses,
            taxDeductibleTotal,
            monthlyAverage,
            topCategory,
            recentReceipts: receipts.slice(-5).reverse(),
          },
        });
      },
    }),
    {
      name: 'receiptroll-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
