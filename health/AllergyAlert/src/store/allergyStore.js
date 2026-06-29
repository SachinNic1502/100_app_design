import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useAllergyStore = create(
  persist(
    (set, get) => ({
      // User Profile
      profile: {
        name: '',
        emergencyContact: {
          name: '',
          phone: '',
          relationship: '',
        },
        bloodType: '',
        medicalConditions: [],
        doctor: {
          name: '',
          phone: '',
        },
      },

      // Allergies
      allergies: [
        {
          id: '1',
          name: 'Peanuts',
          type: 'food',
          severity: 'severe',
          symptoms: ['Anaphylaxis', 'Hives', 'Swelling'],
          notes: 'Carry EpiPen at all times',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Shellfish',
          type: 'food',
          severity: 'moderate',
          symptoms: ['Hives', 'Nausea', 'Difficulty breathing'],
          notes: 'Avoid all seafood restaurants',
          createdAt: new Date().toISOString(),
        },
      ],

      // Scan History
      scanHistory: [
        {
          id: '1',
          productName: 'Chocolate Chip Cookies',
          barcode: '1234567890123',
          scannedAt: new Date().toISOString(),
          status: 'unsafe',
          detectedAllergens: ['Peanuts'],
          confidence: 0.95,
        },
      ],

      // Emergency Contacts
      emergencyContacts: [
        {
          id: '1',
          name: 'John Doe',
          phone: '+1-555-0123',
          relationship: 'Spouse',
          isPrimary: true,
        },
        {
          id: '2',
          name: 'Dr. Smith',
          phone: '+1-555-0456',
          relationship: 'Doctor',
          isPrimary: false,
        },
      ],

      // Settings
      settings: {
        notifications: true,
        autoScan: true,
        emergencyMode: false,
        soundEnabled: true,
        vibrationEnabled: true,
        showWarnings: true,
      },

      // Actions
      updateProfile: (profileData) => {
        set((state) => ({
          profile: { ...state.profile, ...profileData },
        }));
      },

      addAllergy: (allergy) => {
        const newAllergy = {
          ...allergy,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          allergies: [...state.allergies, newAllergy],
        }));
      },

      updateAllergy: (id, updates) => {
        set((state) => ({
          allergies: state.allergies.map((allergy) =>
            allergy.id === id ? { ...allergy, ...updates } : allergy
          ),
        }));
      },

      removeAllergy: (id) => {
        set((state) => ({
          allergies: state.allergies.filter((allergy) => allergy.id !== id),
        }));
      },

      addScanResult: (scanResult) => {
        const newScan = {
          ...scanResult,
          id: Date.now().toString(),
          scannedAt: new Date().toISOString(),
        };
        set((state) => ({
          scanHistory: [newScan, ...state.scanHistory].slice(0, 100), // Keep last 100 scans
        }));
      },

      addEmergencyContact: (contact) => {
        const newContact = {
          ...contact,
          id: Date.now().toString(),
        };
        set((state) => ({
          emergencyContacts: [...state.emergencyContacts, newContact],
        }));
      },

      updateEmergencyContact: (id, updates) => {
        set((state) => ({
          emergencyContacts: state.emergencyContacts.map((contact) =>
            contact.id === id ? { ...contact, ...updates } : contact
          ),
        }));
      },

      removeEmergencyContact: (id) => {
        set((state) => ({
          emergencyContacts: state.emergencyContacts.filter((contact) => contact.id !== id),
        }));
      },

      setPrimaryEmergencyContact: (id) => {
        set((state) => ({
          emergencyContacts: state.emergencyContacts.map((contact) => ({
            ...contact,
            isPrimary: contact.id === id,
          })),
        }));
      },

      updateSettings: (settings) => {
        set((state) => ({
          settings: { ...state.settings, ...settings },
        }));
      },

      toggleEmergencyMode: () => {
        set((state) => ({
          settings: { ...state.settings, emergencyMode: !state.settings.emergencyMode },
        }));
      },

      // Getters
      getSevereAllergies: () => {
        return get().allergies.filter((allergy) => allergy.severity === 'severe' || allergy.severity === 'lifeThreatening');
      },

      getAllergyNames: () => {
        return get().allergies.map((allergy) => allergy.name);
      },

      getPrimaryEmergencyContact: () => {
        return get().emergencyContacts.find((contact) => contact.isPrimary);
      },

      getRecentScans: (limit = 10) => {
        return get().scanHistory.slice(0, limit);
      },

      // Safety check
      checkProductSafety: (ingredients) => {
        const allergies = get().allergies;
        const detectedAllergens = [];
        
        ingredients.forEach((ingredient) => {
          const foundAllergy = allergies.find((allergy) =>
            ingredient.toLowerCase().includes(allergy.name.toLowerCase())
          );
          if (foundAllergy) {
            detectedAllergens.push(foundAllergy.name);
          }
        });

        const hasSevereAllergy = detectedAllergens.some((allergen) => {
          const allergy = allergies.find((a) => a.name === allergen);
          return allergy && (allergy.severity === 'severe' || allergy.severity === 'lifeThreatening');
        });

        return {
          isSafe: detectedAllergens.length === 0,
          detectedAllergens,
          hasSevereAllergy,
          severity: hasSevereAllergy ? 'danger' : detectedAllergens.length > 0 ? 'caution' : 'safe',
        };
      },
    }),
    {
      name: 'allergylert-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
