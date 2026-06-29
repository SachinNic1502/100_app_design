import React from 'react';
import {
  Alert,
  Share,
  Platform,
} from 'react-native';

interface BackupData {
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

interface RestoreResult {
  success: boolean;
  message: string;
  imported: {
    customers: number;
    products: number;
    transactions: number;
    employees: number;
  };
  errors?: string[];
}

export class DataBackupService {
  static generateBackupData = async (): Promise<BackupData> => {
    // Mock data for backup - in a real app, this would fetch from actual data sources
    const mockCustomers = [
      {
        id: '1',
        name: 'Rahul Kumar',
        phone: '+91 98765 43210',
        email: 'rahul@email.com',
        balance: 15000,
        totalDue: 15000,
        lastTransaction: '2 days ago',
        status: 'active'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        phone: '+91 87654 32109',
        email: 'priya@email.com',
        balance: 12000,
        totalDue: 8000,
        lastTransaction: '1 day ago',
        status: 'active'
      }
    ];

    const mockProducts = [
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
        lastUpdated: '2024-01-15'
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
        lastUpdated: '2024-01-14'
      }
    ];

    const mockTransactions = [
      {
        id: 'TXN001',
        customerId: '1',
        customerName: 'Rahul Kumar',
        date: '2024-01-15',
        items: [{ name: 'Rice Basmati', quantity: 2, price: 120 }],
        total: 240,
        paymentMethod: 'cash',
        status: 'completed'
      },
      {
        id: 'TXN002',
        customerId: '2',
        customerName: 'Priya Sharma',
        date: '2024-01-14',
        items: [{ name: 'Wheat Atta', quantity: 1, price: 250 }],
        total: 250,
        paymentMethod: 'upi',
        status: 'completed'
      }
    ];

    const mockEmployees = [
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
        status: 'active'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        role: 'Cashier',
        department: 'Operations',
        email: 'priya@cashcalc.com',
        phone: '+91 87654 32109',
        salary: 18000,
        attendance: { present: 20, absent: 3, leave: 2, total: 25 },
        joinDate: '2023-03-20',
        status: 'active'
      }
    ];

    const backupData: BackupData = {
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      data: {
        customers: mockCustomers,
        products: mockProducts,
        transactions: mockTransactions,
        employees: mockEmployees,
        inventory: mockProducts, // Same as products for demo
        settings: {
          currency: 'INR',
          taxRate: 18,
          businessName: 'CashCalc Demo',
          businessAddress: '123 Main St, City, State',
          businessPhone: '+91 12345 67890',
          businessEmail: 'info@cashcalc.com'
        }
      }
    };

    return backupData;
  };

  static createBackupFile = async (data: BackupData): Promise<string> => {
    const jsonString = JSON.stringify(data, null, 2);
    return jsonString;
  };

  static saveBackup = async (data: BackupData): Promise<void> => {
    try {
      const backupContent = await this.createBackupFile(data);
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
      const filename = `cashcalc_backup_${timestamp}.json`;
      
      // For demo purposes, we'll use Share API to "save" the backup
      await Share.share({
        message: backupContent,
        title: `CashCalc Backup - ${filename}`,
      });
      
      Alert.alert(
        'Backup Successful',
        `Backup file "${filename}" has been created and shared.`,
        [{ text: 'OK', style: 'default' }]
      );
    } catch (error) {
      console.error('Backup error:', error);
      Alert.alert('Backup Failed', 'Failed to create backup. Please try again.');
    }
  };

  static validateBackupData = (data: any): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (!data.version) {
      errors.push('Missing version information');
    }
    
    if (!data.timestamp) {
      errors.push('Missing timestamp');
    }
    
    if (!data.data) {
      errors.push('Missing data section');
      return { isValid: false, errors };
    }
    
    const { data: backupData } = data;
    
    if (!Array.isArray(backupData.customers)) {
      errors.push('Invalid customers data format');
    }
    
    if (!Array.isArray(backupData.products)) {
      errors.push('Invalid products data format');
    }
    
    if (!Array.isArray(backupData.transactions)) {
      errors.push('Invalid transactions data format');
    }
    
    if (!Array.isArray(backupData.employees)) {
      errors.push('Invalid employees data format');
    }
    
    if (!backupData.settings || typeof backupData.settings !== 'object') {
      errors.push('Invalid settings data format');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  };

  static restoreFromBackup = async (backupContent: string): Promise<RestoreResult> => {
    try {
      const parsedData = JSON.parse(backupContent);
      const validation = this.validateBackupData(parsedData);
      
      if (!validation.isValid) {
        return {
          success: false,
          message: 'Invalid backup format',
          imported: { customers: 0, products: 0, transactions: 0, employees: 0 },
          errors: validation.errors
        };
      }
      
      const { data: backupData } = parsedData;
      
      // In a real app, this would restore data to the actual database
      // For demo purposes, we'll just return the counts
      const result: RestoreResult = {
        success: true,
        message: 'Data restored successfully',
        imported: {
          customers: backupData.customers?.length || 0,
          products: backupData.products?.length || 0,
          transactions: backupData.transactions?.length || 0,
          employees: backupData.employees?.length || 0
        }
      };
      
      return result;
    } catch (error) {
      return {
        success: false,
        message: 'Failed to parse backup file',
        imported: { customers: 0, products: 0, transactions: 0, employees: 0 },
        errors: ['Invalid JSON format']
      };
    }
  };

  static getBackupInfo = (): { lastBackup: string | null; totalBackups: number } => {
    // Mock backup info - in a real app, this would check actual backup files
    return {
      lastBackup: '2024-01-15T10:30:00.000Z',
      totalBackups: 5
    };
  };

  static scheduleAutoBackup = (intervalHours: number = 24): void => {
    // In a real app, this would set up a background task for automatic backups
    console.log(`Auto backup scheduled every ${intervalHours} hours`);
  };

  static deleteOldBackups = (daysToKeep: number = 30): void => {
    // In a real app, this would delete backup files older than specified days
    console.log(`Deleting backups older than ${daysToKeep} days`);
  };
}

// React Hook for data backup
export const useDataBackup = () => {
  const createBackup = async () => {
    const backupData = await DataBackupService.generateBackupData();
    await DataBackupService.saveBackup(backupData);
  };

  const restoreBackup = async (backupContent: string) => {
    const result = await DataBackupService.restoreFromBackup(backupContent);
    
    if (result.success) {
      Alert.alert(
        'Restore Successful',
        `Successfully restored:\n• ${result.imported.customers} customers\n• ${result.imported.products} products\n• ${result.imported.transactions} transactions\n• ${result.imported.employees} employees`,
        [{ text: 'OK', style: 'default' }]
      );
    } else {
      Alert.alert(
        'Restore Failed',
        `Failed to restore data:\n${result.message}\n\nErrors:\n${result.errors?.join('\n') || 'None'}`,
        [{ text: 'OK', style: 'default' }]
      );
    }
    
    return result;
  };

  const getBackupInfo = () => {
    return DataBackupService.getBackupInfo();
  };

  const scheduleAutoBackup = (intervalHours?: number) => {
    DataBackupService.scheduleAutoBackup(intervalHours);
  };

  return {
    createBackup,
    restoreBackup,
    getBackupInfo,
    scheduleAutoBackup,
  };
};
