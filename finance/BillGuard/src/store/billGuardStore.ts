import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { icons } from '../constants/icons';

// Subscription data interface
export interface Subscription {
  id: string;
  name: string;
  icon: string;
  category: 'entertainment' | 'productivity' | 'cloud' | 'music' | 'streaming' | 'other';
  price: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly';
  nextBillingDate: string;
  isActive: boolean;
  autoRenew: boolean;
  usage: 'high' | 'medium' | 'low';
  lastUsed?: string;
  notes?: string;
}

// Analytics data interface
export interface Analytics {
  totalMonthlyCost: number;
  totalYearlyCost: number;
  activeSubscriptions: number;
  inactiveSubscriptions: number;
  categoryBreakdown: {
    entertainment: number;
    productivity: number;
    cloud: number;
    music: number;
    streaming: number;
    other: number;
  };
  savingsPotential: number;
}

interface BillGuardStore {
  // State
  subscriptions: Subscription[];
  analytics: Analytics;
  
  // Actions
  addSubscription: (subscription: Omit<Subscription, 'id'>) => void;
  updateSubscription: (id: string, updates: Partial<Subscription>) => void;
  deleteSubscription: (id: string) => void;
  toggleSubscription: (id: string) => void;
  calculateAnalytics: () => void;
}

// Initial subscriptions data
const initialSubscriptions: Subscription[] = [
  {
    id: '1',
    name: 'Netflix',
    icon: icons.netflix,
    category: 'streaming',
    price: 15.99,
    currency: 'USD',
    billingCycle: 'monthly',
    nextBillingDate: '2026-05-18',
    isActive: true,
    autoRenew: true,
    usage: 'high',
    lastUsed: '2026-04-17',
  },
  {
    id: '2',
    name: 'Spotify',
    icon: icons.spotify,
    category: 'music',
    price: 9.99,
    currency: 'USD',
    billingCycle: 'monthly',
    nextBillingDate: '2026-05-01',
    isActive: true,
    autoRenew: true,
    usage: 'high',
    lastUsed: '2026-04-18',
  },
  {
    id: '3',
    name: 'YouTube Premium',
    icon: icons.youtube,
    category: 'streaming',
    price: 11.99,
    currency: 'USD',
    billingCycle: 'monthly',
    nextBillingDate: '2026-05-10',
    isActive: true,
    autoRenew: true,
    usage: 'medium',
    lastUsed: '2026-04-15',
  },
  {
    id: '4',
    name: 'Amazon Prime',
    icon: icons.amazon,
    category: 'entertainment',
    price: 14.99,
    currency: 'USD',
    billingCycle: 'monthly',
    nextBillingDate: '2026-05-15',
    isActive: true,
    autoRenew: true,
    usage: 'medium',
    lastUsed: '2026-04-10',
  },
  {
    id: '5',
    name: 'Adobe Creative Cloud',
    icon: icons.adobe,
    category: 'productivity',
    price: 54.99,
    currency: 'USD',
    billingCycle: 'monthly',
    nextBillingDate: '2026-05-05',
    isActive: true,
    autoRenew: true,
    usage: 'low',
    lastUsed: '2026-04-01',
  },
];

const initialAnalytics: Analytics = {
  totalMonthlyCost: 0,
  totalYearlyCost: 0,
  activeSubscriptions: 0,
  inactiveSubscriptions: 0,
  categoryBreakdown: {
    entertainment: 0,
    productivity: 0,
    cloud: 0,
    music: 0,
    streaming: 0,
    other: 0,
  },
  savingsPotential: 0,
};

const useBillGuardStore = create<BillGuardStore>()(
  persist(
    (set, get) => ({
      subscriptions: initialSubscriptions,
      analytics: initialAnalytics,

      addSubscription: (subscription) => {
        const newSubscription: Subscription = {
          ...subscription,
          id: Date.now().toString(),
        };
        set((state) => ({
          subscriptions: [...state.subscriptions, newSubscription],
        }));
        get().calculateAnalytics();
      },

      updateSubscription: (id, updates) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((sub) =>
            sub.id === id ? { ...sub, ...updates } : sub
          ),
        }));
        get().calculateAnalytics();
      },

      deleteSubscription: (id) => {
        set((state) => ({
          subscriptions: state.subscriptions.filter((sub) => sub.id !== id),
        }));
        get().calculateAnalytics();
      },

      toggleSubscription: (id) => {
        set((state) => ({
          subscriptions: state.subscriptions.map((sub) =>
            sub.id === id ? { ...sub, isActive: !sub.isActive } : sub
          ),
        }));
        get().calculateAnalytics();
      },

      calculateAnalytics: () => {
        const { subscriptions } = get();
        const activeSubs = subscriptions.filter((s) => s.isActive);
        
        const totalMonthlyCost = activeSubs.reduce((sum, sub) => {
          const monthlyCost = sub.billingCycle === 'yearly' 
            ? sub.price / 12 
            : sub.price;
          return sum + monthlyCost;
        }, 0);

        const totalYearlyCost = activeSubs.reduce((sum, sub) => {
          const yearlyCost = sub.billingCycle === 'yearly' 
            ? sub.price 
            : sub.price * 12;
          return sum + yearlyCost;
        }, 0);

        const categoryBreakdown = {
          entertainment: 0,
          productivity: 0,
          cloud: 0,
          music: 0,
          streaming: 0,
          other: 0,
        };

        activeSubs.forEach((sub) => {
          const monthlyCost = sub.billingCycle === 'yearly' 
            ? sub.price / 12 
            : sub.price;
          categoryBreakdown[sub.category] += monthlyCost;
        });

        // Calculate potential savings from low-usage subscriptions
        const savingsPotential = activeSubs
          .filter((s) => s.usage === 'low')
          .reduce((sum, sub) => {
            const monthlyCost = sub.billingCycle === 'yearly' 
              ? sub.price / 12 
              : sub.price;
            return sum + monthlyCost;
          }, 0);

        set({
          analytics: {
            totalMonthlyCost,
            totalYearlyCost,
            activeSubscriptions: activeSubs.length,
            inactiveSubscriptions: subscriptions.length - activeSubs.length,
            categoryBreakdown,
            savingsPotential,
          },
        });
      },
    }),
    {
      name: 'billguard-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// Initialize analytics on load
useBillGuardStore.getState().calculateAnalytics();

export default useBillGuardStore;
