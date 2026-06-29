import React from 'react';
import { Alert, Platform } from 'react-native';

export interface OfflineData {
  version: string;
  timestamp: string;
  data: {
    customers: any[];
    products: any[];
    transactions: any[];
    employees: any[];
    inventory: any[];
    settings: any;
  };
}

export interface SyncOperation {
  id: string;
  type: 'create' | 'update' | 'delete';
  entity: 'customer' | 'product' | 'transaction' | 'employee';
  data: any;
  timestamp: string;
  synced: boolean;
}

export interface OfflineStats {
  isOnline: boolean;
  lastSyncTime: string | null;
  pendingSyncs: number;
  offlineChanges: number;
  cachedData: {
    customers: number;
    products: number;
    transactions: number;
  };
}

export class OfflineModeService {
  private static readonly STORAGE_KEYS = {
    OFFLINE_DATA: '@cashcalc_offline_data',
    PENDING_SYNCS: '@cashcalc_pending_syncs',
    LAST_SYNC: '@cashcalc_last_sync',
    OFFLINE_MODE: '@cashcalc_offline_mode',
  };

  private static pendingSyncs: SyncOperation[] = [];
  private static offlineData: OfflineData | null = null;
  private static isOnline: boolean = true;
  private static syncInProgress: boolean = false;

  static initializeOfflineMode = async (): Promise<void> => {
    try {
      // Load offline data
      await this.loadOfflineData();
      
      // Load pending syncs
      await this.loadPendingSyncs();
      
      // Check network status
      this.checkNetworkStatus();
      
      // Set up network status listener
      this.setupNetworkListener();
      
      console.log('Offline mode initialized');
    } catch (error) {
      console.error('Failed to initialize offline mode:', error);
    }
  };

  static checkNetworkStatus = (): boolean => {
    // Mock network check - in real app, would use NetInfo or similar
    this.isOnline = Math.random() > 0.2; // 80% chance of being online for demo
    return this.isOnline;
  };

  static setupNetworkListener = (): void => {
    // Mock network listener - in real app, would use NetInfo.addEventListener
    setInterval(() => {
      const wasOnline = this.isOnline;
      this.isOnline = this.checkNetworkStatus();
      
      if (!wasOnline && this.isOnline) {
        console.log('Network restored - starting sync');
        this.syncPendingOperations();
      }
    }, 5000); // Check every 5 seconds
  };

  static loadOfflineData = async (): Promise<void> => {
    try {
      // Mock loading from AsyncStorage
      const mockOfflineData: OfflineData = {
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        data: {
          customers: [
            {
              id: '1',
              name: 'Rahul Kumar',
              phone: '+91 98765 43210',
              email: 'rahul@email.com',
              balance: 15000,
              totalDue: 15000,
              lastTransaction: '2 days ago',
              status: 'active',
              offline: true
            },
            {
              id: '2',
              name: 'Priya Sharma',
              phone: '+91 87654 32109',
              email: 'priya@email.com',
              balance: 12000,
              totalDue: 8000,
              lastTransaction: '1 day ago',
              status: 'active',
              offline: true
            }
          ],
          products: [
            {
              id: '1',
              name: 'Rice Basmati 1kg',
              sku: 'RICE001',
              category: 'Grocery',
              price: 120,
              cost: 100,
              stock: 50,
              minStock: 10,
              supplier: 'Grain Corp',
              lastUpdated: '2024-01-15',
              offline: true
            },
            {
              id: '2',
              name: 'Wheat Atta 5kg',
              sku: 'WHEAT001',
              category: 'Grocery',
              price: 250,
              cost: 200,
              stock: 30,
              minStock: 5,
              supplier: 'Flour Mills',
              lastUpdated: '2024-01-14',
              offline: true
            }
          ],
          transactions: [
            {
              id: 'TXN001',
              customerId: '1',
              customerName: 'Rahul Kumar',
              date: '2024-01-15',
              items: [{ name: 'Rice Basmati', quantity: 2, price: 120 }],
              total: 240,
              paymentMethod: 'cash',
              status: 'completed',
              offline: true
            }
          ],
          employees: [
            {
              id: '1',
              name: 'Rajesh Kumar',
              role: 'Sales Executive',
              department: 'Sales',
              email: 'rajesh@cashcalc.com',
              phone: '+91 98765 43210',
              salary: 25000,
              attendance: { present: 22, absent: 2, leave: 1, total: 25 },
              joinDate: '2023-01-15',
              status: 'active',
              offline: true
            }
          ],
          inventory: [],
          settings: {
            currency: 'INR',
            taxRate: 18,
            businessName: 'CashCalc Demo',
            businessAddress: '123 Main St, City, State',
            businessPhone: '+91 12345 67890',
            businessEmail: 'info@cashcalc.com',
            offlineMode: true
          }
        }
      };

      this.offlineData = mockOfflineData;
      console.log('Offline data loaded');
    } catch (error) {
      console.error('Failed to load offline data:', error);
      this.offlineData = null;
    }
  };

  static loadPendingSyncs = async (): Promise<void> => {
    try {
      // Mock loading from AsyncStorage
      this.pendingSyncs = [
        {
          id: 'sync_1',
          type: 'create',
          entity: 'transaction',
          data: {
            id: 'TXN002',
            customerId: '2',
            customerName: 'Priya Sharma',
            date: '2024-01-16',
            items: [{ name: 'Wheat Atta', quantity: 1, price: 250 }],
            total: 250,
            paymentMethod: 'upi',
            status: 'completed'
          },
          timestamp: '2024-01-16T10:30:00.000Z',
          synced: false
        },
        {
          id: 'sync_2',
          type: 'update',
          entity: 'customer',
          data: {
            id: '1',
            name: 'Rahul Kumar',
            phone: '+91 98765 43210',
            email: 'rahul.updated@email.com',
            balance: 14500,
            totalDue: 14500
          },
          timestamp: '2024-01-16T11:15:00.000Z',
          synced: false
        }
      ];
      console.log('Pending syncs loaded:', this.pendingSyncs.length);
    } catch (error) {
      console.error('Failed to load pending syncs:', error);
      this.pendingSyncs = [];
    }
  };

  static saveOfflineData = async (): Promise<void> => {
    try {
      if (!this.offlineData) return;

      // Mock saving to AsyncStorage
      console.log('Saving offline data...');
      
      // Update timestamp
      this.offlineData.timestamp = new Date().toISOString();
      
      console.log('Offline data saved');
    } catch (error) {
      console.error('Failed to save offline data:', error);
    }
  };

  static savePendingSyncs = async (): Promise<void> => {
    try {
      // Mock saving to AsyncStorage
      console.log('Saving pending syncs...');
      console.log('Pending syncs saved:', this.pendingSyncs.length);
    } catch (error) {
      console.error('Failed to save pending syncs:', error);
    }
  };

  static addOfflineOperation = async (
    type: 'create' | 'update' | 'delete',
    entity: 'customer' | 'product' | 'transaction' | 'employee',
    data: any
  ): Promise<void> => {
    try {
      const operation: SyncOperation = {
        id: `${entity}_${Date.now()}`,
        type,
        entity,
        data,
        timestamp: new Date().toISOString(),
        synced: false
      };

      this.pendingSyncs.push(operation);
      await this.savePendingSyncs();

      // Update local data immediately
      this.updateLocalData(type, entity, data);

      console.log(`Offline ${type} operation added for ${entity}`);
    } catch (error) {
      console.error('Failed to add offline operation:', error);
    }
  };

  static updateLocalData = (
    type: 'create' | 'update' | 'delete',
    entity: 'customer' | 'product' | 'transaction' | 'employee',
    data: any
  ): void => {
    if (!this.offlineData) return;

    switch (entity) {
      case 'customer':
        if (type === 'create') {
          this.offlineData.data.customers.push({ ...data, offline: true });
        } else if (type === 'update') {
          const index = this.offlineData.data.customers.findIndex(c => c.id === data.id);
          if (index !== -1) {
            this.offlineData.data.customers[index] = { ...data, offline: true };
          }
        } else if (type === 'delete') {
          this.offlineData.data.customers = this.offlineData.data.customers.filter(c => c.id !== data.id);
        }
        break;

      case 'product':
        if (type === 'create') {
          this.offlineData.data.products.push({ ...data, offline: true });
        } else if (type === 'update') {
          const index = this.offlineData.data.products.findIndex(p => p.id === data.id);
          if (index !== -1) {
            this.offlineData.data.products[index] = { ...data, offline: true };
          }
        } else if (type === 'delete') {
          this.offlineData.data.products = this.offlineData.data.products.filter(p => p.id !== data.id);
        }
        break;

      case 'transaction':
        if (type === 'create') {
          this.offlineData.data.transactions.push({ ...data, offline: true });
        } else if (type === 'update') {
          const index = this.offlineData.data.transactions.findIndex(t => t.id === data.id);
          if (index !== -1) {
            this.offlineData.data.transactions[index] = { ...data, offline: true };
          }
        } else if (type === 'delete') {
          this.offlineData.data.transactions = this.offlineData.data.transactions.filter(t => t.id !== data.id);
        }
        break;

      case 'employee':
        if (type === 'create') {
          this.offlineData.data.employees.push({ ...data, offline: true });
        } else if (type === 'update') {
          const index = this.offlineData.data.employees.findIndex(e => e.id === data.id);
          if (index !== -1) {
            this.offlineData.data.employees[index] = { ...data, offline: true };
          }
        } else if (type === 'delete') {
          this.offlineData.data.employees = this.offlineData.data.employees.filter(e => e.id !== data.id);
        }
        break;
    }

    this.saveOfflineData();
  };

  static syncPendingOperations = async (): Promise<void> => {
    if (!this.isOnline || this.syncInProgress) return;

    this.syncInProgress = true;

    try {
      const unsyncedOperations = this.pendingSyncs.filter(op => !op.synced);
      
      for (const operation of unsyncedOperations) {
        try {
          // Mock sync operation - in real app, would make API call
          console.log(`Syncing ${operation.type} operation for ${operation.entity}`);
          
          // Simulate network delay
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Mark as synced
          operation.synced = true;
          
          console.log(`Successfully synced ${operation.type} operation for ${operation.entity}`);
        } catch (error) {
          console.error(`Failed to sync operation ${operation.id}:`, error);
        }
      }

      // Remove synced operations
      this.pendingSyncs = this.pendingSyncs.filter(op => !op.synced);
      await this.savePendingSyncs();

      // Update last sync time
      await this.updateLastSyncTime();

      console.log('Sync completed');
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      this.syncInProgress = false;
    }
  };

  static updateLastSyncTime = async (): Promise<void> => {
    try {
      // Mock saving to AsyncStorage
      console.log('Last sync time updated');
    } catch (error) {
      console.error('Failed to update last sync time:', error);
    }
  };

  static getOfflineStats = (): OfflineStats => {
    return {
      isOnline: this.isOnline,
      lastSyncTime: '2024-01-15T10:30:00.000Z', // Mock last sync time
      pendingSyncs: this.pendingSyncs.filter(op => !op.synced).length,
      offlineChanges: this.pendingSyncs.length,
      cachedData: {
        customers: this.offlineData?.data.customers.length || 0,
        products: this.offlineData?.data.products.length || 0,
        transactions: this.offlineData?.data.transactions.length || 0,
      }
    };
  };

  static getOfflineData = (): OfflineData | null => {
    return this.offlineData;
  };

  static getPendingSyncs = (): SyncOperation[] => {
    return this.pendingSyncs;
  };

  static forceSync = async (): Promise<void> => {
    if (!this.isOnline) {
      Alert.alert(
        'No Internet Connection',
        'Please connect to the internet to sync data.',
        [{ text: 'OK', style: 'default' }]
      );
      return;
    }

    Alert.alert(
      'Force Sync',
      'This will sync all pending changes. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sync', onPress: () => this.syncPendingOperations() }
      ]
    );
  };

  static clearOfflineData = async (): Promise<void> => {
    Alert.alert(
      'Clear Offline Data',
      'This will remove all cached offline data. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: async () => {
            this.offlineData = null;
            this.pendingSyncs = [];
            console.log('Offline data cleared');
          }
        }
      ]
    );
  };

  static enableOfflineMode = async (): Promise<void> => {
    this.isOnline = false;
    console.log('Offline mode enabled');
  };

  static disableOfflineMode = async (): Promise<void> => {
    this.isOnline = true;
    console.log('Offline mode disabled');
  };

  static isOfflineMode = (): boolean => {
    return !this.isOnline;
  };

  static getNetworkStatus = (): boolean => {
    return this.isOnline;
  };
}

// React Hook for offline mode
export const useOfflineMode = () => {
  const [isOnline, setIsOnline] = React.useState(OfflineModeService.getNetworkStatus());
  const [offlineStats, setOfflineStats] = React.useState(OfflineModeService.getOfflineStats());

  const initializeOfflineMode = async () => {
    await OfflineModeService.initializeOfflineMode();
    setIsOnline(OfflineModeService.getNetworkStatus());
    setOfflineStats(OfflineModeService.getOfflineStats());
  };

  const addOfflineOperation = async (
    type: 'create' | 'update' | 'delete',
    entity: 'customer' | 'product' | 'transaction' | 'employee',
    data: any
  ) => {
    await OfflineModeService.addOfflineOperation(type, entity, data);
    setOfflineStats(OfflineModeService.getOfflineStats());
  };

  const forceSync = async () => {
    await OfflineModeService.forceSync();
    setOfflineStats(OfflineModeService.getOfflineStats());
  };

  const clearOfflineData = async () => {
    await OfflineModeService.clearOfflineData();
    setOfflineStats(OfflineModeService.getOfflineStats());
  };

  const enableOfflineMode = async () => {
    await OfflineModeService.enableOfflineMode();
    setIsOnline(false);
    setOfflineStats(OfflineModeService.getOfflineStats());
  };

  const disableOfflineMode = async () => {
    await OfflineModeService.disableOfflineMode();
    setIsOnline(true);
    setOfflineStats(OfflineModeService.getOfflineStats());
  };

  const refreshStats = () => {
    setOfflineStats(OfflineModeService.getOfflineStats());
  };

  // Auto-refresh stats every 5 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      const newStats = OfflineModeService.getOfflineStats();
      const newIsOnline = OfflineModeService.getNetworkStatus();
      
      if (JSON.stringify(newStats) !== JSON.stringify(offlineStats)) {
        setOfflineStats(newStats);
      }
      
      if (newIsOnline !== isOnline) {
        setIsOnline(newIsOnline);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isOnline, offlineStats]);

  return {
    isOnline,
    offlineStats,
    initializeOfflineMode,
    addOfflineOperation,
    forceSync,
    clearOfflineData,
    enableOfflineMode,
    disableOfflineMode,
    refreshStats,
    getOfflineData: OfflineModeService.getOfflineData,
    getPendingSyncs: OfflineModeService.getPendingSyncs,
    isOfflineMode: OfflineModeService.isOfflineMode,
  };
};
