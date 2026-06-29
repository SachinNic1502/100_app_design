import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Transaction categories
export const categories = [
  { id: 'food', name: 'Food & Dining', icon: '🍔', color: '#EF4444' },
  { id: 'transport', name: 'Transportation', icon: '🚗', color: '#F59E0B' },
  { id: 'shopping', name: 'Shopping', icon: '🛒', color: '#8B5CF6' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#EC4899' },
  { id: 'health', name: 'Health & Fitness', icon: '🏥', color: '#10B981' },
  { id: 'education', name: 'Education', icon: '📚', color: '#3B82F6' },
  { id: 'utilities', name: 'Utilities', icon: '💡', color: '#6B7280' },
  { id: 'housing', name: 'Housing', icon: '🏠', color: '#8B5CF6' },
  { id: 'insurance', name: 'Insurance', icon: '🛡️', color: '#059669' },
  { id: 'taxes', name: 'Taxes', icon: '📝', color: '#DC2626' },
  { id: 'salary', name: 'Salary', icon: '💼', color: '#10B981' },
  { id: 'investment', name: 'Investment', icon: '📈', color: '#F59E0B' },
  { id: 'other', name: 'Other', icon: '📦', color: '#6B7280' },
];

// Initial budget categories
export const initialBudgets = [
  { id: 'food', name: 'Food & Dining', limit: 500, spent: 0, icon: '🍔', color: '#EF4444' },
  { id: 'transport', name: 'Transportation', limit: 200, spent: 0, icon: '🚗', color: '#F59E0B' },
  { id: 'shopping', name: 'Shopping', limit: 300, spent: 0, icon: '🛒', color: '#8B5CF6' },
  { id: 'entertainment', name: 'Entertainment', limit: 150, spent: 0, icon: '🎬', color: '#EC4899' },
  { id: 'utilities', name: 'Utilities', limit: 200, spent: 0, icon: '💡', color: '#6B7280' },
  { id: 'other', name: 'Other', limit: 100, spent: 0, icon: '📦', color: '#6B7280' },
];

const useFinanceStore = create(
  persist(
    (set, get) => ({
      // User Profile
      profile: {
        name: 'User',
        currency: '₹',
        monthlyBudget: 2000,
        savingsGoal: 10000,
      },

      // Transactions
      transactions: [],

      // Budgets
      budgets: initialBudgets,

      // Savings Goals
      savingsGoals: [
        { id: 'emergency', name: 'Emergency Fund', target: 5000, current: 0, icon: '🔒' },
        { id: 'vacation', name: 'Vacation', target: 3000, current: 0, icon: '✈️' },
        { id: 'newCar', name: 'New Car', target: 20000, current: 0, icon: '🚗' },
      ],

      // Settings
      settings: {
        notifications: true,
        biometricAuth: false,
        darkMode: false,
        currency: 'USD',
      },

      // Actions
      updateProfile: (profile) => set({ profile: { ...get().profile, ...profile } }),

      addTransaction: (transaction) => {
        const newTransaction = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          ...transaction,
        };
        set({ transactions: [newTransaction, ...get().transactions] });

        // Update budget spent amount
        const { budgets } = get();
        const updatedBudgets = budgets.map(budget => {
          if (budget.id === transaction.category && transaction.type === 'expense') {
            return { ...budget, spent: budget.spent + transaction.amount };
          }
          return budget;
        });
        set({ budgets: updatedBudgets });
      },

      updateTransaction: (id, updates) => {
        const { transactions } = get();
        const updatedTransactions = transactions.map(t =>
          t.id === id ? { ...t, ...updates } : t
        );
        set({ transactions: updatedTransactions });
      },

      deleteTransaction: (id) => {
        const { transactions } = get();
        const transaction = transactions.find(t => t.id === id);
        const updatedTransactions = transactions.filter(t => t.id !== id);
        set({ transactions: updatedTransactions });

        // Update budget spent amount
        if (transaction && transaction.type === 'expense') {
          const { budgets } = get();
          const updatedBudgets = budgets.map(budget => {
            if (budget.id === transaction.category) {
              return { ...budget, spent: Math.max(0, budget.spent - transaction.amount) };
            }
            return budget;
          });
          set({ budgets: updatedBudgets });
        }
      },

      updateBudget: (id, updates) => {
        const { budgets } = get();
        const updatedBudgets = budgets.map(b =>
          b.id === id ? { ...b, ...updates } : b
        );
        set({ budgets: updatedBudgets });
      },

      addSavingsGoal: (goal) => {
        const newGoal = {
          id: Date.now().toString(),
          current: 0,
          ...goal,
        };
        set({ savingsGoals: [...get().savingsGoals, newGoal] });
      },

      updateSavingsGoal: (id, updates) => {
        const { savingsGoals } = get();
        const updatedGoals = savingsGoals.map(g =>
          g.id === id ? { ...g, ...updates } : g
        );
        set({ savingsGoals: updatedGoals });
      },

      deleteSavingsGoal: (id) => {
        const { savingsGoals } = get();
        set({ savingsGoals: savingsGoals.filter(g => g.id !== id) });
      },

      updateSettings: (settings) => {
        set({ settings: { ...get().settings, ...settings } });
      },

      // Getters
      getTotalIncome: () => {
        const { transactions } = get();
        return transactions
          .filter(t => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
      },

      getTotalExpenses: () => {
        const { transactions } = get();
        return transactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
      },

      getBalance: () => {
        return get().getTotalIncome() - get().getTotalExpenses();
      },

      getTransactionsByCategory: (categoryId) => {
        const { transactions } = get();
        return transactions.filter(t => t.category === categoryId);
      },

      getTransactionsByDateRange: (startDate, endDate) => {
        const { transactions } = get();
        return transactions.filter(t => {
          const date = new Date(t.date);
          return date >= new Date(startDate) && date <= new Date(endDate);
        });
      },

      getMonthlySpending: (month, year) => {
        const { transactions } = get();
        return transactions
          .filter(t => {
            const date = new Date(t.date);
            return (
              t.type === 'expense' &&
              date.getMonth() === month &&
              date.getFullYear() === year
            );
          })
          .reduce((sum, t) => sum + t.amount, 0);
      },

      getBudgetProgress: (budgetId) => {
        const { budgets } = get();
        const budget = budgets.find(b => b.id === budgetId);
        if (!budget) return 0;
        return (budget.spent / budget.limit) * 100;
      },

      getTotalSavings: () => {
        const { savingsGoals } = get();
        return savingsGoals.reduce((sum, g) => sum + g.current, 0);
      },

      resetData: () => {
        set({
          transactions: [],
          budgets: initialBudgets,
          savingsGoals: [
            { id: 'emergency', name: 'Emergency Fund', target: 5000, current: 0, icon: '🔒' },
            { id: 'vacation', name: 'Vacation', target: 3000, current: 0, icon: '✈️' },
            { id: 'newCar', name: 'New Car', target: 20000, current: 0, icon: '🚗' },
          ],
        });
      },
    }),
    {
      name: 'finance-storage',
      storage: createJSONStorage(() => require('@react-native-async-storage/async-storage').default),
    }
  )
);

export default useFinanceStore;
