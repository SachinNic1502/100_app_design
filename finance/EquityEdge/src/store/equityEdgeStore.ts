import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Equity grant types
export type GrantType = 'options' | 'rsu' | 'sars' | 'other';

export interface EquityGrant {
  id: string;
  type: GrantType;
  companyName: string;
  grantDate: string;
  totalShares: number;
  grantPrice: number;
  currentPrice: number;
  vestingSchedule: 'monthly' | 'quarterly' | 'annually' | 'cliff' | 'custom';
  vestingPeriod: number; // in months
  cliffPeriod: number; // in months
  exercisedShares: number;
  status: 'active' | 'exercised' | 'expired' | 'cancelled';
  notes?: string;
}

// Vesting event
export interface VestingEvent {
  id: string;
  grantId: string;
  date: string;
  sharesVested: number;
  sharesExercised: number;
  exercisePrice: number;
}

// Settings
export interface EquitySettings {
  defaultVestingPeriod: number;
  defaultCliffPeriod: number;
  currency: 'USD' | 'EUR' | 'GBP';
  taxRate: number;
}

// Computed portfolio summary
export interface PortfolioSummary {
  totalGrants: number;
  totalShares: number;
  totalVested: number;
  totalUnvested: number;
  totalValue: number;
  totalExercisedValue: number;
  potentialGain: number;
}

interface EquityEdgeState {
  grants: EquityGrant[];
  vestingEvents: VestingEvent[];
  settings: EquitySettings;
  
  // Actions
  addGrant: (grant: Omit<EquityGrant, 'id'>) => void;
  updateGrant: (id: string, grant: Partial<EquityGrant>) => void;
  deleteGrant: (id: string) => void;
  exerciseShares: (grantId: string, shares: number, exercisePrice: number) => void;
  
  addVestingEvent: (event: Omit<VestingEvent, 'id'>) => void;
  
  updateSettings: (settings: Partial<EquitySettings>) => void;
  
  // Computed selectors
  getPortfolioSummary: () => PortfolioSummary;
  getGrantById: (id: string) => EquityGrant | undefined;
  getVestingSchedule: (grantId: string) => VestingEvent[];
}

const defaultSettings: EquitySettings = {
  defaultVestingPeriod: 48,
  defaultCliffPeriod: 12,
  currency: 'USD',
  taxRate: 0.22,
};

const useEquityEdgeStore = create<EquityEdgeState>()(
  persist(
    (set, get) => ({
      grants: [],
      vestingEvents: [],
      settings: defaultSettings,
      
      addGrant: (grant) => {
        const newGrant: EquityGrant = {
          ...grant,
          id: Date.now().toString(),
        };
        set((state) => ({ grants: [...state.grants, newGrant] }));
      },
      
      updateGrant: (id, grant) => {
        set((state) => ({
          grants: state.grants.map((g) =>
            g.id === id ? { ...g, ...grant } : g
          ),
        }));
      },
      
      deleteGrant: (id) => {
        set((state) => ({
          grants: state.grants.filter((g) => g.id !== id),
          vestingEvents: state.vestingEvents.filter((e) => e.grantId !== id),
        }));
      },
      
      exerciseShares: (grantId, shares, exercisePrice) => {
        const state = get();
        const grant = state.grants.find((g) => g.id === grantId);
        if (!grant) return;
        
        const event: VestingEvent = {
          id: Date.now().toString(),
          grantId,
          date: new Date().toISOString(),
          sharesVested: 0,
          sharesExercised: shares,
          exercisePrice,
        };
        
        set((state) => ({
          vestingEvents: [...state.vestingEvents, event],
          grants: state.grants.map((g) =>
            g.id === grantId
              ? { ...g, exercisedShares: g.exercisedShares + shares }
              : g
          ),
        }));
      },
      
      addVestingEvent: (event) => {
        const newEvent: VestingEvent = {
          ...event,
          id: Date.now().toString(),
        };
        set((state) => ({ vestingEvents: [...state.vestingEvents, newEvent] }));
      },
      
      updateSettings: (settings) => {
        set((state) => ({
          settings: { ...state.settings, ...settings },
        }));
      },
      
      getPortfolioSummary: () => {
        const state = get();
        const totalGrants = state.grants.length;
        const totalShares = state.grants.reduce((sum, g) => sum + g.totalShares, 0);
        const totalExercisedShares = state.grants.reduce((sum, g) => sum + g.exercisedShares, 0);
        const totalVested = totalExercisedShares; // Simplified calculation
        const totalUnvested = totalShares - totalVested;
        const totalValue = state.grants.reduce((sum, g) => sum + (g.totalShares * g.currentPrice), 0);
        const totalExercisedValue = state.grants.reduce((sum, g) => sum + (g.exercisedShares * g.currentPrice), 0);
        const totalGrantValue = state.grants.reduce((sum, g) => sum + (g.totalShares * g.grantPrice), 0);
        const potentialGain = totalValue - totalGrantValue;
        
        return {
          totalGrants,
          totalShares,
          totalVested,
          totalUnvested,
          totalValue,
          totalExercisedValue,
          potentialGain,
        };
      },
      
      getGrantById: (id) => {
        const state = get();
        return state.grants.find((g) => g.id === id);
      },
      
      getVestingSchedule: (grantId) => {
        const state = get();
        return state.vestingEvents.filter((e) => e.grantId === grantId);
      },
    }),
    {
      name: 'equity-edge-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useEquityEdgeStore;
