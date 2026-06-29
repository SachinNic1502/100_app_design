import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Loan Types
export type LoanStatus = 'active' | 'overdue' | 'completed' | 'pending';
export type LoanType = 'lent' | 'borrowed';

export interface Loan {
  id: string;
  name: string;
  amount: number;
  type: LoanType;
  status: LoanStatus;
  dueDate: string;
  contactName: string;
  contactPhone?: string;
  notes?: string;
  createdAt: string;
  payments: Payment[];
}

export interface Payment {
  id: string;
  loanId: string;
  amount: number;
  date: string;
  notes?: string;
  createdAt: string;
}

interface LendLensStore {
  // State
  loans: Loan[];
  
  // Actions
  addLoan: (loan: Omit<Loan, 'id' | 'createdAt' | 'payments'>) => void;
  updateLoan: (id: string, loan: Partial<Loan>) => void;
  deleteLoan: (id: string) => void;
  
  addPayment: (payment: Omit<Payment, 'id' | 'createdAt'>) => void;
  updatePayment: (loanId: string, paymentId: string, payment: Partial<Payment>) => void;
  deletePayment: (loanId: string, paymentId: string) => void;
  
  // Computed
  getTotalLent: () => number;
  getTotalBorrowed: () => number;
  getTotalOutstanding: () => number;
  getLoansByStatus: (status: LoanStatus) => Loan[];
}

export const useLendLensStore = create<LendLensStore>()(
  persist(
    (set, get) => ({
      // Initial State
      loans: [],
      
      // Loan Actions
      addLoan: (loanData) => {
        const newLoan: Loan = {
          ...loanData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          payments: [],
        };
        set((state) => ({ loans: [...state.loans, newLoan] }));
      },
      
      updateLoan: (id, loanData) => {
        set((state) => ({
          loans: state.loans.map((l) => (l.id === id ? { ...l, ...loanData } : l)),
        }));
      },
      
      deleteLoan: (id) => {
        set((state) => ({ loans: state.loans.filter((l) => l.id !== id) }));
      },
      
      // Payment Actions
      addPayment: (paymentData) => {
        const newPayment: Payment = {
          ...paymentData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          loans: state.loans.map((loan) =>
            loan.id === paymentData.loanId
              ? { ...loan, payments: [...loan.payments, newPayment] }
              : loan
          ),
        }));
      },
      
      updatePayment: (loanId, paymentId, paymentData) => {
        set((state) => ({
          loans: state.loans.map((loan) =>
            loan.id === loanId
              ? {
                  ...loan,
                  payments: loan.payments.map((p) =>
                    p.id === paymentId ? { ...p, ...paymentData } : p
                  ),
                }
              : loan
          ),
        }));
      },
      
      deletePayment: (loanId, paymentId) => {
        set((state) => ({
          loans: state.loans.map((loan) =>
            loan.id === loanId
              ? { ...loan, payments: loan.payments.filter((p) => p.id !== paymentId) }
              : loan
          ),
        }));
      },
      
      // Computed
      getTotalLent: () => {
        const { loans } = get();
        return loans
          .filter((l) => l.type === 'lent')
          .reduce((sum, loan) => {
            const paid = loan.payments.reduce((pSum, p) => pSum + p.amount, 0);
            return sum + (loan.amount - paid);
          }, 0);
      },
      
      getTotalBorrowed: () => {
        const { loans } = get();
        return loans
          .filter((l) => l.type === 'borrowed')
          .reduce((sum, loan) => {
            const paid = loan.payments.reduce((pSum, p) => pSum + p.amount, 0);
            return sum + (loan.amount - paid);
          }, 0);
      },
      
      getTotalOutstanding: () => {
        const { loans } = get();
        return loans.reduce((sum, loan) => {
          const paid = loan.payments.reduce((pSum, p) => pSum + p.amount, 0);
          return sum + (loan.amount - paid);
        }, 0);
      },
      
      getLoansByStatus: (status) => {
        const { loans } = get();
        return loans.filter((l) => l.status === status);
      },
    }),
    {
      name: 'lend-lens-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
