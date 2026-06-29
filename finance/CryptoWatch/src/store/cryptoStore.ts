import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Cryptocurrency data interface
export interface Cryptocurrency {
  id: string;
  symbol: string;
  name: string;
  currentPrice: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  marketCap: number;
  volume24h: number;
  circulatingSupply: number;
  icon: string;
  color: string;
}

// Portfolio holding interface
export interface PortfolioHolding {
  id: string;
  cryptoId: string;
  symbol: string;
  name: string;
  amount: number;
  averageBuyPrice: number;
  currentPrice: number;
  totalValue: number;
  profitLoss: number;
  profitLossPercentage: number;
  icon: string;
  color: string;
}

// Price alert interface
export interface PriceAlert {
  id: string;
  cryptoId: string;
  symbol: string;
  name: string;
  targetPrice: number;
  currentPrice: number;
  condition: 'above' | 'below';
  isActive: boolean;
  createdAt: string;
  triggeredAt?: string;
  icon: string;
}

// Initial cryptocurrency data (simulated)
const initialCryptocurrencies: Cryptocurrency[] = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    currentPrice: 67500.00,
    priceChange24h: 1250.50,
    priceChangePercentage24h: 1.89,
    marketCap: 1325000000000,
    volume24h: 28500000000,
    circulatingSupply: 19600000,
    icon: '₿',
    color: '#F7931A',
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    currentPrice: 3450.00,
    priceChange24h: -85.25,
    priceChangePercentage24h: -2.41,
    marketCap: 415000000000,
    volume24h: 15200000000,
    circulatingSupply: 120000000,
    icon: 'Ξ',
    color: '#627EEA',
  },
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    currentPrice: 145.50,
    priceChange24h: 8.75,
    priceChangePercentage24h: 6.40,
    marketCap: 65000000000,
    volume24h: 3200000000,
    circulatingSupply: 447000000,
    icon: '◎',
    color: '#00FFA3',
  },
  {
    id: 'cardano',
    symbol: 'ADA',
    name: 'Cardano',
    currentPrice: 0.45,
    priceChange24h: 0.02,
    priceChangePercentage24h: 4.65,
    marketCap: 16000000000,
    volume24h: 450000000,
    circulatingSupply: 35500000000,
    icon: '₳',
    color: '#0033AD',
  },
  {
    id: 'polkadot',
    symbol: 'DOT',
    name: 'Polkadot',
    currentPrice: 7.25,
    priceChange24h: -0.15,
    priceChangePercentage24h: -2.03,
    marketCap: 9500000000,
    volume24h: 280000000,
    circulatingSupply: 1310000000,
    icon: '●',
    color: '#E6007A',
  },
];

// Initial portfolio holdings
const initialPortfolioHoldings: PortfolioHolding[] = [
  {
    id: '1',
    cryptoId: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    amount: 0.5,
    averageBuyPrice: 65000.00,
    currentPrice: 67500.00,
    totalValue: 33750.00,
    profitLoss: 1250.00,
    profitLossPercentage: 1.92,
    icon: '₿',
    color: '#F7931A',
  },
  {
    id: '2',
    cryptoId: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    amount: 5.0,
    averageBuyPrice: 3200.00,
    currentPrice: 3450.00,
    totalValue: 17250.00,
    profitLoss: 1250.00,
    profitLossPercentage: 7.81,
    icon: 'Ξ',
    color: '#627EEA',
  },
];

// Initial price alerts
const initialPriceAlerts: PriceAlert[] = [
  {
    id: '1',
    cryptoId: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    targetPrice: 70000.00,
    currentPrice: 67500.00,
    condition: 'above',
    isActive: true,
    createdAt: new Date().toISOString(),
    icon: '₿',
  },
];

interface CryptoStore {
  // State
  cryptocurrencies: Cryptocurrency[];
  portfolioHoldings: PortfolioHolding[];
  priceAlerts: PriceAlert[];
  selectedCurrency: string;
  isLoading: boolean;

  // Computed values
  getTotalPortfolioValue: () => number;
  getTotalProfitLoss: () => number;
  getTotalProfitLossPercentage: () => number;
  getTopPerformers: () => PortfolioHolding[];
  getWorstPerformers: () => PortfolioHolding[];

  // Actions
  updateCryptocurrencyPrices: (updates: { id: string; price: number; change24h: number; changePercentage24h: number }[]) => void;
  addHolding: (holding: Omit<PortfolioHolding, 'id' | 'totalValue' | 'profitLoss' | 'profitLossPercentage'>) => void;
  updateHolding: (id: string, updates: Partial<PortfolioHolding>) => void;
  removeHolding: (id: string) => void;
  addAlert: (alert: Omit<PriceAlert, 'id' | 'createdAt'>) => void;
  updateAlert: (id: string, updates: Partial<PriceAlert>) => void;
  removeAlert: (id: string) => void;
  setSelectedCurrency: (currency: string) => void;
  setLoading: (loading: boolean) => void;
}

const useCryptoStore = create<CryptoStore>()(
  persist(
    (set, get) => ({
      // Initial state
      cryptocurrencies: initialCryptocurrencies,
      portfolioHoldings: initialPortfolioHoldings,
      priceAlerts: initialPriceAlerts,
      selectedCurrency: 'USD',
      isLoading: false,

      // Computed values
      getTotalPortfolioValue: () => {
        const { portfolioHoldings } = get();
        return portfolioHoldings.reduce((sum, holding) => sum + holding.totalValue, 0);
      },

      getTotalProfitLoss: () => {
        const { portfolioHoldings } = get();
        return portfolioHoldings.reduce((sum, holding) => sum + holding.profitLoss, 0);
      },

      getTotalProfitLossPercentage: () => {
        const { portfolioHoldings } = get();
        if (portfolioHoldings.length === 0) return 0;
        const totalCost = portfolioHoldings.reduce((sum, holding) => sum + (holding.amount * holding.averageBuyPrice), 0);
        const totalValue = portfolioHoldings.reduce((sum, holding) => sum + holding.totalValue, 0);
        if (totalCost === 0) return 0;
        return ((totalValue - totalCost) / totalCost) * 100;
      },

      getTopPerformers: () => {
        const { portfolioHoldings } = get();
        return [...portfolioHoldings].sort((a, b) => b.profitLossPercentage - a.profitLossPercentage).slice(0, 3);
      },

      getWorstPerformers: () => {
        const { portfolioHoldings } = get();
        return [...portfolioHoldings].sort((a, b) => a.profitLossPercentage - b.profitLossPercentage).slice(0, 3);
      },

      // Actions
      updateCryptocurrencyPrices: (updates) => {
        set((state) => ({
          cryptocurrencies: state.cryptocurrencies.map((crypto) => {
            const update = updates.find((u) => u.id === crypto.id);
            if (update) {
              return {
                ...crypto,
                currentPrice: update.price,
                priceChange24h: update.change24h,
                priceChangePercentage24h: update.changePercentage24h,
              };
            }
            return crypto;
          }),
          portfolioHoldings: state.portfolioHoldings.map((holding) => {
            const update = updates.find((u) => u.id === holding.cryptoId);
            if (update) {
              const totalValue = holding.amount * update.price;
              const profitLoss = totalValue - (holding.amount * holding.averageBuyPrice);
              const profitLossPercentage = (profitLoss / (holding.amount * holding.averageBuyPrice)) * 100;
              return {
                ...holding,
                currentPrice: update.price,
                totalValue,
                profitLoss,
                profitLossPercentage,
              };
            }
            return holding;
          }),
          priceAlerts: state.priceAlerts.map((alert) => {
            const update = updates.find((u) => u.id === alert.cryptoId);
            if (update) {
              return {
                ...alert,
                currentPrice: update.price,
              };
            }
            return alert;
          }),
        }));
      },

      addHolding: (holding) => {
        const totalValue = holding.amount * holding.currentPrice;
        const profitLoss = totalValue - (holding.amount * holding.averageBuyPrice);
        const profitLossPercentage = (profitLoss / (holding.amount * holding.averageBuyPrice)) * 100;

        const newHolding: PortfolioHolding = {
          ...holding,
          id: Date.now().toString(),
          totalValue,
          profitLoss,
          profitLossPercentage,
        };

        set((state) => ({
          portfolioHoldings: [...state.portfolioHoldings, newHolding],
        }));
      },

      updateHolding: (id, updates) => {
        set((state) => ({
          portfolioHoldings: state.portfolioHoldings.map((holding) =>
            holding.id === id ? { ...holding, ...updates } : holding
          ),
        }));
      },

      removeHolding: (id) => {
        set((state) => ({
          portfolioHoldings: state.portfolioHoldings.filter((holding) => holding.id !== id),
        }));
      },

      addAlert: (alert) => {
        const newAlert: PriceAlert = {
          ...alert,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          priceAlerts: [...state.priceAlerts, newAlert],
        }));
      },

      updateAlert: (id, updates) => {
        set((state) => ({
          priceAlerts: state.priceAlerts.map((alert) =>
            alert.id === id ? { ...alert, ...updates } : alert
          ),
        }));
      },

      removeAlert: (id) => {
        set((state) => ({
          priceAlerts: state.priceAlerts.filter((alert) => alert.id !== id),
        }));
      },

      setSelectedCurrency: (currency) => {
        set({ selectedCurrency: currency });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'crypto-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useCryptoStore;
