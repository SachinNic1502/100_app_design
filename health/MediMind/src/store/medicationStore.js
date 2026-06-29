import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Medication Types
export const MEDICATION_TYPES = {
  pill: 'Pill',
  tablet: 'Tablet',
  capsule: 'Capsule',
  liquid: 'Liquid',
  injection: 'Injection',
  inhaler: 'Inhaler',
  drops: 'Drops',
  cream: 'Cream',
  patch: 'Patch',
};

// Frequency Options
export const FREQUENCY_OPTIONS = {
  once: 'Once',
  daily: 'Daily',
  twice: 'Twice Daily',
  three: 'Three Times Daily',
  four: 'Four Times Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
  as_needed: 'As Needed',
};

// Time of Day Options
export const TIME_OF_DAY = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
  night: 'Night',
};

// Priority Levels
export const PRIORITY_LEVELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
};

// Status Options
export const MEDICATION_STATUS = {
  taken: 'taken',
  missed: 'missed',
  skipped: 'skipped',
  upcoming: 'upcoming',
};

export const useMedicationStore = create(
  persist(
    (set, get) => ({
      // User Profile
      profile: {
        name: '',
        age: 25,
        emergencyContact: '',
        doctor: '',
        pharmacy: '',
      },
      
      // Medications
      medications: [
        {
          id: '1',
          name: 'Vitamin D',
          type: 'pill',
          dosage: '1000 IU',
          frequency: 'daily',
          timeOfDay: ['morning'],
          startDate: new Date().toISOString(),
          endDate: null,
          instructions: 'Take with food',
          priority: 'low',
          color: '#10B981',
          reminderEnabled: true,
          doctor: 'Dr. Smith',
          pharmacy: 'CVS',
          refills: 2,
          totalRefills: 3,
        },
        {
          id: '2',
          name: 'Lisinopril',
          type: 'tablet',
          dosage: '10mg',
          frequency: 'daily',
          timeOfDay: ['morning'],
          startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          endDate: null,
          instructions: 'Take once daily in the morning',
          priority: 'high',
          color: '#EF4444',
          reminderEnabled: true,
          doctor: 'Dr. Johnson',
          pharmacy: 'Walgreens',
          refills: 1,
          totalRefills: 5,
        },
      ],
      
      // Reminders
      reminders: [
        {
          id: '1',
          medicationId: '1',
          time: '08:00',
          days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
          enabled: true,
        },
        {
          id: '2',
          medicationId: '2',
          time: '09:00',
          days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
          enabled: true,
        },
      ],
      
      // Adherence History
      adherenceHistory: [
        {
          id: '1',
          medicationId: '1',
          date: new Date(Date.now() - 24 * 60 * 60 * 1000),
          status: 'taken',
          timeString: '08:15',
        },
        {
          id: '2',
          medicationId: '2',
          date: new Date(Date.now() - 24 * 60 * 60 * 1000),
          status: 'taken',
          timeString: '09:10',
        },
        {
          id: '3',
          medicationId: '1',
          date: new Date(),
          status: 'upcoming',
          timeString: '08:00',
        },
        {
          id: '4',
          medicationId: '2',
          date: new Date(),
          status: 'upcoming',
          timeString: '09:00',
        },
      ],
      
      // Actions
      updateProfile: (profile) => set({ profile: { ...get().profile, ...profile } }),
      
      addMedication: (medication) => {
        const newMedication = {
          id: Date.now().toString(),
          ...medication,
          startDate: new Date().toISOString(),
        };
        set((state) => ({
          medications: [...state.medications, newMedication],
        }));
        return newMedication;
      },
      
      updateMedication: (id, updates) => set((state) => ({
        medications: state.medications.map(med => 
          med.id === id ? { ...med, ...updates } : med
        ),
      })),
      
      deleteMedication: (id) => set((state) => ({
        medications: state.medications.filter(med => med.id !== id),
        reminders: state.reminders.filter(rem => rem.medicationId !== id),
        adherenceHistory: state.adherenceHistory.filter(hist => hist.medicationId !== id),
      })),
      
      addReminder: (reminder) => {
        const newReminder = {
          id: Date.now().toString(),
          ...reminder,
        };
        set((state) => ({
          reminders: [...state.reminders, newReminder],
        }));
        return newReminder;
      },
      
      updateReminder: (id, updates) => set((state) => ({
        reminders: state.reminders.map(rem => 
          rem.id === id ? { ...rem, ...updates } : rem
        ),
      })),
      
      deleteReminder: (id) => set((state) => ({
        reminders: state.reminders.filter(rem => rem.id !== id),
      })),
      
      recordAdherence: (medicationId, status, time = new Date()) => {
        const adherence = {
          id: Date.now().toString(),
          medicationId,
          date: time, // Store as Date object
          status,
          timeString: time instanceof Date ? time.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
          }) : new Date(time).toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
          }),
        };
        set((state) => ({
          adherenceHistory: [...state.adherenceHistory, adherence],
        }));
        return adherence;
      },
      
      // Getters
      getTodaysMedications: () => {
        const { medications, reminders } = get();
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
        const todayReminders = reminders.filter(rem => 
          rem.enabled && rem.days.includes(today)
        );
        
        return todayReminders.map(reminder => {
          const medication = medications.find(med => med.id === reminder.medicationId);
          return {
            ...reminder,
            medication,
          };
        }).filter(item => item.medication);
      },
      
      getTodaysAdherence: () => {
        const today = new Date().toDateString();
        const { adherenceHistory } = get();
        
        return adherenceHistory.filter(record => 
          (record.date instanceof Date ? record.date : new Date(record.date)).toDateString() === today
        );
      },
      
      getAdherenceRate: (days = 7) => {
        const { adherenceHistory, medications } = get();
        const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
        
        const recentHistory = adherenceHistory.filter(record => 
          (record.date instanceof Date ? record.date : new Date(record.date)) >= cutoffDate
        );
        
        const totalDoses = recentHistory.length;
        const takenDoses = recentHistory.filter(record => record.status === 'taken').length;
        
        return totalDoses > 0 ? (takenDoses / totalDoses) * 100 : 0;
      },
      
      getUpcomingReminders: () => {
        const today = new Date();
        const currentTime = today.toTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: false 
        }).slice(0, 5);
        
        const todayName = today.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
        const { reminders, medications } = get();
        
        return reminders
          .filter(rem => 
            rem.enabled && 
            rem.days.includes(todayName) && 
            rem.time > currentTime
          )
          .sort((a, b) => a.time.localeCompare(b.time))
          .map(reminder => {
            const medication = medications.find(med => med.id === reminder.medicationId);
            return { ...reminder, medication };
          })
          .filter(item => item.medication);
      },
      
      getMissedDoses: () => {
        const today = new Date();
        const currentTime = today.toTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: false 
        }).slice(0, 5);
        
        const todayName = today.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
        const { reminders, medications, adherenceHistory } = get();
        
        const todayReminders = reminders.filter(rem => 
          rem.enabled && 
          rem.days.includes(todayName) && 
          rem.time <= currentTime
        );
        
        return todayReminders.filter(reminder => {
          const medication = medications.find(med => med.id === reminder.medicationId);
          if (!medication) return false;
          
          const hasTaken = adherenceHistory.some(record => 
            record.medicationId === reminder.medicationId &&
            record.date.toDateString() === today.toDateString() &&
            record.status === 'taken'
          );
          
          return !hasTaken;
        }).map(reminder => {
          const medication = medications.find(med => med.id === reminder.medicationId);
          return { ...reminder, medication };
        });
      },
      
      getMedicationsNeedingRefill: () => {
        const { medications } = get();
        return medications.filter(med => med.refills <= 1);
      },
    }),
    {
      name: 'medimind-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
