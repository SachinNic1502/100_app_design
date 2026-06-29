import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HEART_RATE_ZONES = {
  resting: { min: 0, max: 60, color: '#10B981', label: 'Resting' },
  fatBurn: { min: 60, max: 100, color: '#F59E0B', label: 'Fat Burn' },
  cardio: { min: 100, max: 140, color: '#EF4444', label: 'Cardio' },
  peak: { min: 140, max: 200, color: '#7C3ED', label: 'Peak' },
};

const BP_CATEGORIES = {
  normal: { systolic: [0, 120], diastolic: [0, 80], label: 'Normal', color: '#10B981' },
  elevated: { systolic: [120, 129], diastolic: [0, 80], label: 'Elevated', color: '#F59E0B' },
  stage1: { systolic: [130, 139], diastolic: [80, 89], label: 'Stage 1', color: '#F97316' },
  stage2: { systolic: [140, 180], diastolic: [90, 120], label: 'Stage 2', color: '#EF4444' },
  crisis: { systolic: [180, 300], diastolic: [120, 200], label: 'Crisis', color: '#7F1D1D' },
};

export const useVitalsStore = create(
  persist(
    (set, get) => ({
      // Current readings
      currentHeartRate: 72,
      isMonitoring: false,
      
      // History
      heartRateHistory: [],
      bpHistory: [],
      oxygenHistory: [],
      
      // User settings
      age: 30,
      maxHeartRate: 190,
      restingHeartRate: 65,
      
      // Alerts
      alerts: [],
      alertEnabled: true,
      
      // Add heart rate reading
      addHeartRate: (bpm, timestamp = new Date().toISOString()) => {
        const reading = { bpm, timestamp, id: Date.now() };
        set((state) => ({
          heartRateHistory: [...state.heartRateHistory.slice(-99), reading],
          currentHeartRate: bpm,
        }));
        get().checkAlerts('heartRate', bpm);
      },
      
      // Add BP reading
      addBP: (systolic, diastolic, timestamp = new Date().toISOString()) => {
        const reading = { systolic, diastolic, timestamp, id: Date.now() };
        set((state) => ({
          bpHistory: [...state.bpHistory.slice(-99), reading],
        }));
        get().checkAlerts('bp', { systolic, diastolic });
      },
      
      // Add oxygen reading
      addOxygen: (percentage, timestamp = new Date().toISOString()) => {
        const reading = { percentage, timestamp, id: Date.now() };
        set((state) => ({
          oxygenHistory: [...state.oxygenHistory.slice(-99), reading],
        }));
        get().checkAlerts('oxygen', percentage);
      },
      
      // Start/stop monitoring
      startMonitoring: () => set({ isMonitoring: true }),
      stopMonitoring: () => set({ isMonitoring: false }),
      
      // Update current heart rate (for live monitoring)
      updateCurrentHeartRate: (bpm) => set({ currentHeartRate: bpm }),
      
      // User settings
      updateSettings: (settings) => set((state) => ({ ...state, ...settings })),
      calculateMaxHeartRate: () => {
        const { age } = get();
        const maxHR = 220 - age;
        set({ maxHeartRate: maxHR });
        return maxHR;
      },
      
      // Get heart rate zone
      getHeartRateZone: (bpm) => {
        const { maxHeartRate } = get();
        const percentage = (bpm / maxHeartRate) * 100;
        
        if (percentage < 50) return HEART_RATE_ZONES.resting;
        if (percentage < 70) return HEART_RATE_ZONES.fatBurn;
        if (percentage < 85) return HEART_RATE_ZONES.cardio;
        return HEART_RATE_ZONES.peak;
      },
      
      // Get BP category
      getBPCategory: (systolic, diastolic) => {
        for (const [key, category] of Object.entries(BP_CATEGORIES)) {
          const [sysMin, sysMax] = category.systolic;
          const [diaMin, diaMax] = category.diastolic;
          
          if (systolic >= sysMin && systolic <= sysMax &&
              diastolic >= diaMin && diastolic <= diaMax) {
            return { ...category, key };
          }
        }
        // Default to normal if doesn't match any category
        return { ...BP_CATEGORIES.normal, key: 'normal' };
      },
      
      // Check and create alerts
      checkAlerts: (type, value) => {
        if (!get().alertEnabled) return;
        
        let alert = null;
        
        if (type === 'heartRate') {
          const { maxHeartRate } = get();
          if (value > maxHeartRate * 0.9) {
            alert = {
              id: Date.now(),
              type: 'heartRate',
              severity: 'warning',
              message: `High heart rate detected: ${value} bpm`,
              timestamp: new Date().toISOString(),
            };
          } else if (value > 100 && value < 60) {
            alert = {
              id: Date.now(),
              type: 'heartRate',
              severity: 'info',
              message: `Heart rate out of normal range: ${value} bpm`,
              timestamp: new Date().toISOString(),
            };
          }
        } else if (type === 'bp') {
          const { systolic, diastolic } = value;
          const category = get().getBPCategory(systolic, diastolic);
          
          if (category.key === 'stage2' || category.key === 'crisis') {
            alert = {
              id: Date.now(),
              type: 'bp',
              severity: category.key === 'crisis' ? 'danger' : 'warning',
              message: `${category.label} BP: ${systolic}/${diastolic}`,
              timestamp: new Date().toISOString(),
            };
          }
        } else if (type === 'oxygen') {
          if (value < 90) {
            alert = {
              id: Date.now(),
              type: 'oxygen',
              severity: 'danger',
              message: `Low oxygen level: ${value}%`,
              timestamp: new Date().toISOString(),
            };
          } else if (value < 95) {
            alert = {
              id: Date.now(),
              type: 'oxygen',
              severity: 'warning',
              message: `Oxygen level below normal: ${value}%`,
              timestamp: new Date().toISOString(),
            };
          }
        }
        
        if (alert) {
          set((state) => ({
            alerts: [alert, ...state.alerts.slice(-49)],
          }));
        }
      },
      
      // Clear alerts
      clearAlert: (id) => set((state) => ({
        alerts: state.alerts.filter((a) => a.id !== id),
      })),
      clearAllAlerts: () => set({ alerts: [] }),
      
      // Toggle alerts
      toggleAlerts: () => set((state) => ({ alertEnabled: !state.alertEnabled })),
      
      // Get stats
      getHeartRateStats: () => {
        const { heartRateHistory, maxHeartRate } = get();
        if (heartRateHistory.length === 0) {
          return { avg: 0, min: 0, max: 0, resting: 0, recovery: 0 };
        }
        
        const values = heartRateHistory.map((h) => h.bpm);
        const avg = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
        const min = Math.min(...values);
        const max = Math.max(...values);
        
        // Estimate resting HR (lowest 10% of readings)
        const sorted = [...values].sort((a, b) => a - b);
        const resting = Math.round(sorted.slice(0, Math.ceil(values.length * 0.1)).reduce((a, b) => a + b, 0) / Math.ceil(values.length * 0.1));
        
        // Calculate HRV score (simplified)
        const recovery = Math.max(0, Math.min(100, Math.round((maxHeartRate - avg) / maxHeartRate * 100)));
        
        return { avg, min, max, resting, recovery };
      },
      
      // Get today's readings
      getTodayReadings: () => {
        const today = new Date().toDateString();
        const { heartRateHistory, bpHistory, oxygenHistory } = get();
        
        return {
          heartRate: heartRateHistory.filter((h) => new Date(h.timestamp).toDateString() === today),
          bp: bpHistory.filter((h) => new Date(h.timestamp).toDateString() === today),
          oxygen: oxygenHistory.filter((h) => new Date(h.timestamp).toDateString() === today),
        };
      },
      
      // Simulate readings (for demo)
      simulateReading: () => {
        const baseHR = get().restingHeartRate || 65;
        const variation = Math.random() * 30 - 10;
        const bpm = Math.round(baseHR + variation);
        get().addHeartRate(bpm);
        return bpm;
      },
    }),
    {
      name: 'pulsecheck-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
