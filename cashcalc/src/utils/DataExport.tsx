import React from 'react';
import {
  Alert,
  Share,
  Platform,
} from 'react-native';

// Simple date formatter
const formatDate = (date: Date, formatStr: string): string => {
  const d = new Date(date);
  const day = d.getDate().toString().padStart(2, '0');
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const year = d.getFullYear();
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');
  
  switch (formatStr) {
    case 'dd MMM yyyy HH:mm':
      return `${day} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]} ${year} ${hours}:${minutes}`;
    case 'yyyyMMdd_HHmmss':
      return `${year}${month}${day}_${hours}${minutes}${d.getSeconds().toString().padStart(2, '0')}`;
    case 'dd MMM yyyy':
      return `${day} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]} ${year}`;
    default:
      return d.toISOString();
  }
};

interface ExportData {
  type: 'customers' | 'products' | 'transactions' | 'inventory' | 'employees' | 'reports';
  data: any[];
  filename?: string;
}

interface CustomerData {
  id: string;
  name: string;
  phone: string;
  email?: string;
  balance: number;
  totalDue: number;
  lastTransaction: string;
  status: 'active' | 'inactive';
}

interface ProductData {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  supplier: string;
  lastUpdated: string;
}

interface TransactionData {
  id: string;
  customerId: string;
  customerName: string;
  date: string;
  items: any[];
  total: number;
  paymentMethod: string;
  status: string;
}

interface EmployeeData {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  salary: number;
  attendance: any;
  joinDate: string;
  status: 'active' | 'inactive' | 'on_leave';
}

export class DataExportService {
  static formatCurrency = (amount: number): string => {
    return `₹${Math.abs(amount).toLocaleString('en-IN')}`;
  };

  static generateCSV = (data: any[], headers: string[]): string => {
    const csvContent = [
      headers.join(','),
      ...data.map(item => {
        return headers.map(header => {
          const value = item[header] || '';
          // Escape commas and quotes in values
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        }).join(',');
      })
    ].join('\n');
    
    return csvContent;
  };

  static generateJSON = (data: any[]): string => {
    return JSON.stringify(data, null, 2);
  };

  static generateHTML = (data: any[], title: string, headers: { key: string; label: string }[]): string => {
    const tableRows = data.map(item => {
      const cells = headers.map(header => {
        const value = item[header.key] || '';
        return `<td>${value}</td>`;
      }).join('');
      return `<tr>${cells}</tr>`;
    }).join('');

    return `
<!DOCTYPE html>
<html>
<head>
    <title>${title}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h1 { color: #333; }
        table { border-collapse: collapse; width: 100%; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; font-weight: bold; }
        .date { text-align: right; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <h1>${title}</h1>
    <div class="date">Generated on ${formatDate(new Date(), 'dd MMM yyyy HH:mm')}</div>
    <table>
        <thead>
            <tr>${headers.map(h => `<th>${h.label}</th>`).join('')}</tr>
        </thead>
        <tbody>
            ${tableRows}
        </tbody>
    </table>
</body>
</html>`;
  };

  static exportCustomers = (customers: CustomerData[], format: 'csv' | 'json' | 'html'): string => {
    const headers = ['id', 'name', 'phone', 'email', 'balance', 'totalDue', 'lastTransaction', 'status'];
    const htmlHeaders = [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Name' },
      { key: 'phone', label: 'Phone' },
      { key: 'email', label: 'Email' },
      { key: 'balance', label: 'Balance' },
      { key: 'totalDue', label: 'Total Due' },
      { key: 'lastTransaction', label: 'Last Transaction' },
      { key: 'status', label: 'Status' }
    ];

    switch (format) {
      case 'csv':
        return this.generateCSV(customers, headers);
      case 'json':
        return this.generateJSON(customers);
      case 'html':
        return this.generateHTML(customers, 'Customer Report', htmlHeaders);
      default:
        return this.generateCSV(customers, headers);
    }
  };

  static exportProducts = (products: ProductData[], format: 'csv' | 'json' | 'html'): string => {
    const headers = ['id', 'name', 'sku', 'category', 'price', 'cost', 'stock', 'minStock', 'supplier', 'lastUpdated'];
    const htmlHeaders = [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Product Name' },
      { key: 'sku', label: 'SKU' },
      { key: 'category', label: 'Category' },
      { key: 'price', label: 'Price' },
      { key: 'cost', label: 'Cost' },
      { key: 'stock', label: 'Stock' },
      { key: 'minStock', label: 'Min Stock' },
      { key: 'supplier', label: 'Supplier' },
      { key: 'lastUpdated', label: 'Last Updated' }
    ];

    switch (format) {
      case 'csv':
        return this.generateCSV(products, headers);
      case 'json':
        return this.generateJSON(products);
      case 'html':
        return this.generateHTML(products, 'Product Report', htmlHeaders);
      default:
        return this.generateCSV(products, headers);
    }
  };

  static exportTransactions = (transactions: TransactionData[], format: 'csv' | 'json' | 'html'): string => {
    const headers = ['id', 'customerId', 'customerName', 'date', 'total', 'paymentMethod', 'status'];
    const htmlHeaders = [
      { key: 'id', label: 'Transaction ID' },
      { key: 'customerId', label: 'Customer ID' },
      { key: 'customerName', label: 'Customer Name' },
      { key: 'date', label: 'Date' },
      { key: 'total', label: 'Total' },
      { key: 'paymentMethod', label: 'Payment Method' },
      { key: 'status', label: 'Status' }
    ];

    switch (format) {
      case 'csv':
        return this.generateCSV(transactions, headers);
      case 'json':
        return this.generateJSON(transactions);
      case 'html':
        return this.generateHTML(transactions, 'Transaction Report', htmlHeaders);
      default:
        return this.generateCSV(transactions, headers);
    }
  };

  static exportEmployees = (employees: EmployeeData[], format: 'csv' | 'json' | 'html'): string => {
    const headers = ['id', 'name', 'role', 'department', 'email', 'phone', 'salary', 'joinDate', 'status'];
    const htmlHeaders = [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role' },
      { key: 'department', label: 'Department' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'salary', label: 'Salary' },
      { key: 'joinDate', label: 'Join Date' },
      { key: 'status', label: 'Status' }
    ];

    switch (format) {
      case 'csv':
        return this.generateCSV(employees, headers);
      case 'json':
        return this.generateJSON(employees);
      case 'html':
        return this.generateHTML(employees, 'Employee Report', htmlHeaders);
      default:
        return this.generateCSV(employees, headers);
    }
  };

  static generateInventoryReport = (products: ProductData[], format: 'csv' | 'json' | 'html'): string => {
    const inventoryData = products.map(product => ({
      ...product,
      stockStatus: product.stock === 0 ? 'Out of Stock' : 
                   product.stock <= product.minStock ? 'Low Stock' : 'In Stock',
      totalValue: product.stock * product.price,
      profitMargin: ((product.price - product.cost) / product.cost * 100).toFixed(1) + '%'
    }));

    const headers = ['id', 'name', 'sku', 'category', 'stock', 'stockStatus', 'totalValue', 'profitMargin'];
    const htmlHeaders = [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Product Name' },
      { key: 'sku', label: 'SKU' },
      { key: 'category', label: 'Category' },
      { key: 'stock', label: 'Stock' },
      { key: 'stockStatus', label: 'Stock Status' },
      { key: 'totalValue', label: 'Total Value' },
      { key: 'profitMargin', label: 'Profit Margin' }
    ];

    switch (format) {
      case 'csv':
        return this.generateCSV(inventoryData, headers);
      case 'json':
        return this.generateJSON(inventoryData);
      case 'html':
        return this.generateHTML(inventoryData, 'Inventory Report', htmlHeaders);
      default:
        return this.generateCSV(inventoryData, headers);
    }
  };

  static generateSalesReport = (transactions: TransactionData[], format: 'csv' | 'json' | 'html'): string => {
    const salesData = transactions.map(transaction => ({
      ...transaction,
      date: formatDate(new Date(transaction.date), 'dd MMM yyyy'),
      itemCount: transaction.items?.length || 0,
      averageItemValue: transaction.total / (transaction.items?.length || 1)
    }));

    const headers = ['id', 'customerName', 'date', 'itemCount', 'total', 'averageItemValue', 'paymentMethod'];
    const htmlHeaders = [
      { key: 'id', label: 'Transaction ID' },
      { key: 'customerName', label: 'Customer Name' },
      { key: 'date', label: 'Date' },
      { key: 'itemCount', label: 'Items Count' },
      { key: 'total', label: 'Total' },
      { key: 'averageItemValue', label: 'Average Item Value' },
      { key: 'paymentMethod', label: 'Payment Method' }
    ];

    switch (format) {
      case 'csv':
        return this.generateCSV(salesData, headers);
      case 'json':
        return this.generateJSON(salesData);
      case 'html':
        return this.generateHTML(salesData, 'Sales Report', htmlHeaders);
      default:
        return this.generateCSV(salesData, headers);
    }
  };

  static saveFile = async (content: string, filename: string, mimeType: string = 'text/csv'): Promise<void> => {
    try {
      const timestamp = formatDate(new Date(), 'yyyyMMdd_HHmmss');
      const fullFilename = `${filename}_${timestamp}.${mimeType.split('/')[1]}`;
      
      // For demo purposes, we'll use Share API to "save" the file
      // In a real app, you would save to actual file system
      await Share.share({
        message: content,
        title: fullFilename
      });
    } catch (error) {
      console.error('Error saving file:', error);
      Alert.alert('Error', 'Failed to export data');
    }
  };

  static exportData = async (data: ExportData, format: 'csv' | 'json' | 'html'): Promise<void> => {
    try {
      let content: string;
      let filename: string;

      switch (data.type) {
        case 'customers':
          content = this.exportCustomers(data.data, format);
          filename = 'customers';
          break;
        case 'products':
          content = this.exportProducts(data.data, format);
          filename = 'products';
          break;
        case 'transactions':
          content = this.exportTransactions(data.data, format);
          filename = 'transactions';
          break;
        case 'inventory':
          content = this.generateInventoryReport(data.data, format);
          filename = 'inventory_report';
          break;
        case 'employees':
          content = this.exportEmployees(data.data, format);
          filename = 'employees';
          break;
        case 'reports':
          content = this.generateSalesReport(data.data, format);
          filename = 'sales_report';
          break;
        default:
          throw new Error('Unsupported export type');
      }

      const mimeType = format === 'html' ? 'text/html' : 
                      format === 'json' ? 'application/json' : 'text/csv';

      await this.saveFile(content, data.filename || filename, mimeType);
      
      Alert.alert(
        'Export Successful',
        `Data exported successfully as ${format.toUpperCase()} format.`,
        [{ text: 'OK', style: 'default' }]
      );
    } catch (error) {
      console.error('Export error:', error);
      Alert.alert('Export Failed', 'Failed to export data. Please try again.');
    }
  };
}

// React Hook for data export
export const useDataExport = () => {
  const exportData = async (data: ExportData, format: 'csv' | 'json' | 'html') => {
    await DataExportService.exportData(data, format);
  };

  const exportCustomers = async (customers: CustomerData[], format: 'csv' | 'json' | 'html') => {
    await DataExportService.exportData({ type: 'customers', data: customers }, format);
  };

  const exportProducts = async (products: ProductData[], format: 'csv' | 'json' | 'html') => {
    await DataExportService.exportData({ type: 'products', data: products }, format);
  };

  const exportTransactions = async (transactions: TransactionData[], format: 'csv' | 'json' | 'html') => {
    await DataExportService.exportData({ type: 'transactions', data: transactions }, format);
  };

  const exportEmployees = async (employees: EmployeeData[], format: 'csv' | 'json' | 'html') => {
    await DataExportService.exportData({ type: 'employees', data: employees }, format);
  };

  const exportInventoryReport = async (products: ProductData[], format: 'csv' | 'json' | 'html') => {
    await DataExportService.exportData({ type: 'inventory', data: products }, format);
  };

  const exportSalesReport = async (transactions: TransactionData[], format: 'csv' | 'json' | 'html') => {
    await DataExportService.exportData({ type: 'reports', data: transactions }, format);
  };

  return {
    exportData,
    exportCustomers,
    exportProducts,
    exportTransactions,
    exportEmployees,
    exportInventoryReport,
    exportSalesReport,
  };
};
