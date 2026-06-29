import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import { useDataExport } from '../../utils/DataExport';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface ReportData {
  sales: number;
  expenses: number;
  profit: number;
  gstCollected: number;
  totalTransactions: number;
  averageSale: number;
}

interface TopProduct {
  name: string;
  quantity: number;
  revenue: number;
}

interface CustomerData {
  name: string;
  totalSpent: number;
  transactions: number;
}

export const ReportsScreen: React.FC = () => {
  const theme = useTheme();
  const { exportSalesReport, exportCustomers } = useDataExport();
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month' | 'year'>('month');
  const [selectedReport, setSelectedReport] = useState<'overview' | 'sales' | 'expenses' | 'gst' | 'customers'>('overview');
  const [searchText, setSearchText] = useState('');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');
  const [reportType, setReportType] = useState<'all' | 'sales' | 'customers' | 'products'>('all');

  const [reportData, setReportData] = useState<ReportData>({
    sales: 125000,
    expenses: 45000,
    profit: 80000,
    gstCollected: 12500,
    totalTransactions: 234,
    averageSale: 534,
  });

  const topProducts: TopProduct[] = [
    { name: 'Rice Basmati 1kg', quantity: 150, revenue: 18000 },
    { name: 'Wheat Atta 5kg', quantity: 85, revenue: 21250 },
    { name: 'Cooking Oil 1L', quantity: 120, revenue: 18000 },
    { name: 'Sugar 1kg', quantity: 200, revenue: 9000 },
    { name: 'Tea Powder 250g', quantity: 95, revenue: 7600 },
  ];

  const topCustomers: CustomerData[] = [
    { name: 'Rahul Kumar', totalSpent: 15000, transactions: 12 },
    { name: 'Priya Sharma', totalSpent: 12500, transactions: 8 },
    { name: 'Amit Singh', totalSpent: 10500, transactions: 15 },
    { name: 'Sneha Patel', totalSpent: 9500, transactions: 10 },
    { name: 'Vikram Reddy', totalSpent: 8500, transactions: 6 },
  ];

  const formatCurrency = (amount: number) => {
    return `₹${Math.abs(amount).toLocaleString('en-IN')}`;
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString('en-IN');
  };

  const handleExportSales = async (format: 'csv' | 'json' | 'html') => {
    // Mock transaction data for export
    const mockTransactions = [
      {
        id: 'TXN001',
        customerId: '1',
        customerName: 'Rahul Kumar',
        date: '2024-01-15',
        items: [{ name: 'Rice Basmati', quantity: 2 }],
        total: 240,
        paymentMethod: 'cash',
        status: 'completed'
      },
      {
        id: 'TXN002',
        customerId: '2',
        customerName: 'Priya Sharma',
        date: '2024-01-14',
        items: [{ name: 'Wheat Atta', quantity: 1 }],
        total: 250,
        paymentMethod: 'upi',
        status: 'completed'
      }
    ];
    
    await exportSalesReport(mockTransactions, format);
  };

  const handleExportCustomers = async (format: 'csv' | 'json' | 'html') => {
    // Mock customer data for export
    const mockCustomers = [
      {
        id: '1',
        name: 'Rahul Kumar',
        phone: '+91 98765 43210',
        email: 'rahul@email.com',
        balance: 15000,
        totalDue: 15000,
        lastTransaction: '2 days ago',
        status: 'active' as const
      },
      {
        id: '2',
        name: 'Priya Sharma',
        phone: '+91 87654 32109',
        email: 'priya@email.com',
        balance: 12000,
        totalDue: 8000,
        lastTransaction: '1 day ago',
        status: 'active' as const
      }
    ];
    
    await exportCustomers(mockCustomers, format);
  };

  const getProfitMargin = () => {
    return reportData.sales > 0 ? ((reportData.profit / reportData.sales) * 100).toFixed(1) : '0';
  };

  // Search and filtering functions
  const filterProducts = (products: TopProduct[]) => {
    return products.filter(product =>
      product.name.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  const filterCustomers = (customers: CustomerData[]) => {
    return customers.filter(customer =>
      customer.name.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  const filterByDate = (items: any[], dateField: string = 'date') => {
    if (dateFilter === 'all') return items;
    
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    return items.filter(item => {
      const itemDate = new Date(item[dateField]);
      switch (dateFilter) {
        case 'today':
          return itemDate >= today;
        case 'week':
          return itemDate >= weekAgo;
        case 'month':
          return itemDate >= monthAgo;
        default:
          return true;
      }
    });
  };

  const getFilteredTopProducts = () => {
    let filtered = [...topProducts];
    if (searchText) {
      filtered = filterProducts(filtered);
    }
    return filtered;
  };

  const getFilteredTopCustomers = () => {
    let filtered = [...topCustomers];
    if (searchText) {
      filtered = filterCustomers(filtered);
    }
    return filtered;
  };

  const clearSearch = () => {
    setSearchText('');
    setDateFilter('all');
    setReportType('all');
  };

  const hasActiveFilters = () => {
    return searchText || dateFilter !== 'all' || reportType !== 'all';
  };

  const handleExportReport = () => {
    Alert.alert(
      'Export Report',
      `Export ${selectedReport} report for ${selectedPeriod}`,
      [
        { text: 'Excel', onPress: () => console.log('Export to Excel') },
        { text: 'PDF', onPress: () => console.log('Export to PDF') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const PeriodChip = ({ period }: { period: typeof selectedPeriod }) => {
    const isSelected = selectedPeriod === period;
    return (
      <TouchableOpacity
        style={[
          styles.periodChip,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          }
        ]}
        onPress={() => setSelectedPeriod(period)}
      >
        <Text style={[
          styles.periodChipText,
          { color: isSelected ? '#000' : theme.colors.text }
        ]}>
          {period.charAt(0).toUpperCase() + period.slice(1)}
        </Text>
      </TouchableOpacity>
    );
  };

  const ReportTypeCard = ({ 
    type, 
    title, 
    icon, 
    description, 
    color 
  }: { 
    type: typeof selectedReport; 
    title: string; 
    icon: string; 
    description: string; 
    color: string; 
  }) => {
    const isSelected = selectedReport === type;
    
    return (
      <TouchableOpacity
        style={[
          styles.reportTypeCard,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          }
        ]}
        onPress={() => setSelectedReport(type)}
      >
        <View style={[styles.reportTypeIcon, { backgroundColor: color + '20' }]}>
          <Icon name={icon} size={24} color={isSelected ? '#000' : color} />
        </View>
        <Text style={[
          styles.reportTypeTitle,
          { color: isSelected ? '#000' : theme.colors.text }
        ]}>
          {title}
        </Text>
        <Text style={[
          styles.reportTypeDescription,
          { color: isSelected ? '#000' : theme.colors.textSecondary }
        ]}>
          {description}
        </Text>
      </TouchableOpacity>
    );
  };

  const MetricCard = ({ 
    title, 
    value, 
    subtitle, 
    trend, 
    color 
  }: { 
    title: string; 
    value: string; 
    subtitle?: string; 
    trend?: number; 
    color: string; 
  }) => (
    <Card padding={16} margin={8} radius={12} style={styles.metricCard}>
      <Text style={[styles.metricTitle, { color: theme.colors.textSecondary }]}>
        {title}
      </Text>
      <Text style={[styles.metricValue, { color: theme.colors.text }]}>
        {value}
      </Text>
      {subtitle && (
        <Text style={[styles.metricSubtitle, { color: theme.colors.textMuted }]}>
          {subtitle}
        </Text>
      )}
      {trend !== undefined && (
        <View style={styles.trendContainer}>
          <Icon 
            name={trend > 0 ? 'trending-up' : 'trending-down'} 
            size={16} 
            color={trend > 0 ? theme.colors.success : theme.colors.error} 
          />
          <Text style={[
            styles.trendText,
            { color: trend > 0 ? theme.colors.success : theme.colors.error }
          ]}>
            {Math.abs(trend)}%
          </Text>
        </View>
      )}
    </Card>
  );

  const renderOverviewReport = () => (
    <View>
      <View style={styles.metricsGrid}>
        <MetricCard
          title="Total Sales"
          value={formatCurrency(reportData.sales)}
          subtitle={`${formatNumber(reportData.totalTransactions)} transactions`}
          trend={12.5}
          color={theme.colors.success}
        />
        <MetricCard
          title="Total Expenses"
          value={formatCurrency(reportData.expenses)}
          trend={-8.2}
          color={theme.colors.error}
        />
        <MetricCard
          title="Net Profit"
          value={formatCurrency(reportData.profit)}
          subtitle={`${getProfitMargin()}% margin`}
          trend={15.8}
          color={theme.colors.primary}
        />
        <MetricCard
          title="Average Sale"
          value={formatCurrency(reportData.averageSale)}
          trend={5.2}
          color={theme.colors.info}
        />
      </View>

      <Card padding={20} margin={8} radius={16}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          GST Summary
        </Text>
        <View style={styles.gstSummary}>
          <View style={styles.gstRow}>
            <Text style={[styles.gstLabel, { color: theme.colors.textSecondary }]}>
              GST Collected (5%)
            </Text>
            <Text style={[styles.gstValue, { color: theme.colors.text }]}>
              {formatCurrency(reportData.gstCollected * 0.4)}
            </Text>
          </View>
          <View style={styles.gstRow}>
            <Text style={[styles.gstLabel, { color: theme.colors.textSecondary }]}>
              GST Collected (12%)
            </Text>
            <Text style={[styles.gstValue, { color: theme.colors.text }]}>
              {formatCurrency(reportData.gstCollected * 0.35)}
            </Text>
          </View>
          <View style={styles.gstRow}>
            <Text style={[styles.gstLabel, { color: theme.colors.textSecondary }]}>
              GST Collected (18%)
            </Text>
            <Text style={[styles.gstValue, { color: theme.colors.text }]}>
              {formatCurrency(reportData.gstCollected * 0.25)}
            </Text>
          </View>
          <View style={[styles.gstRow, styles.gstTotal]}>
            <Text style={[styles.gstLabel, { color: theme.colors.text }]}>
              Total GST
            </Text>
            <Text style={[styles.gstValue, { color: theme.colors.primary, fontWeight: 'bold' }]}>
              {formatCurrency(reportData.gstCollected)}
            </Text>
          </View>
        </View>
      </Card>
    </View>
  );

  const renderSalesReport = () => {
    const filteredProducts = getFilteredTopProducts();
    
    return (
      <View>
        <Card padding={20} margin={8} radius={16}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Top Products {filteredProducts.length !== topProducts.length && `(${filteredProducts.length}/${topProducts.length})`}
          </Text>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <View key={index} style={styles.productRow}>
                <View style={styles.productInfo}>
                  <Text style={[styles.productName, { color: theme.colors.text }]}>
                    {index + 1}. {product.name}
                  </Text>
                  <Text style={[styles.productQuantity, { color: theme.colors.textSecondary }]}>
                    {formatNumber(product.quantity)} units
                  </Text>
                </View>
                <Text style={[styles.productRevenue, { color: theme.colors.success }]}>
                  {formatCurrency(product.revenue)}
                </Text>
              </View>
            ))
          ) : (
            <Text style={[styles.noDataText, { color: theme.colors.textSecondary }]}>
              No products found matching "{searchText}"
            </Text>
          )}
        </Card>

        <Card padding={20} margin={8} radius={16}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Sales by Category
          </Text>
          <View style={styles.categoryBreakdown}>
            <View style={styles.categoryRow}>
              <Text style={[styles.categoryName, { color: theme.colors.text }]}>
                Grocery
              </Text>
              <Text style={[styles.categoryAmount, { color: theme.colors.text }]}>
                {formatCurrency(85000)}
              </Text>
            </View>
            <View style={styles.categoryRow}>
              <Text style={[styles.categoryName, { color: theme.colors.text }]}>
                Beverages
              </Text>
              <Text style={[styles.categoryAmount, { color: theme.colors.text }]}>
                {formatCurrency(25000)}
              </Text>
            </View>
            <View style={styles.categoryRow}>
              <Text style={[styles.categoryName, { color: theme.colors.text }]}>
                Dairy
              </Text>
              <Text style={[styles.categoryAmount, { color: theme.colors.text }]}>
                {formatCurrency(15000)}
              </Text>
            </View>
          </View>
        </Card>
      </View>
    );
  };

  const renderCustomerReport = () => {
    const filteredCustomers = getFilteredTopCustomers();
    
    return (
      <View>
        <Card padding={20} margin={8} radius={16}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Top Customers {filteredCustomers.length !== topCustomers.length && `(${filteredCustomers.length}/${topCustomers.length})`}
          </Text>
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((customer, index) => (
              <View key={index} style={styles.customerRow}>
                <View style={styles.customerInfo}>
                  <Text style={[styles.customerName, { color: theme.colors.text }]}>
                    {index + 1}. {customer.name}
                  </Text>
                  <Text style={[styles.customerTransactions, { color: theme.colors.textSecondary }]}>
                    {customer.transactions} transactions
                  </Text>
                </View>
                <Text style={[styles.customerSpent, { color: theme.colors.primary }]}>
                  {formatCurrency(customer.totalSpent)}
                </Text>
              </View>
            ))
          ) : (
            <Text style={[styles.noDataText, { color: theme.colors.textSecondary }]}>
              No customers found matching "{searchText}"
            </Text>
          )}
        </Card>

      <Card padding={20} margin={8} radius={16}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Customer Analytics
        </Text>
        <View style={styles.analyticsGrid}>
          <View style={styles.analyticsItem}>
            <Text style={[styles.analyticsValue, { color: theme.colors.text }]}>
              {formatNumber(156)}
            </Text>
            <Text style={[styles.analyticsLabel, { color: theme.colors.textSecondary }]}>
              Total Customers
            </Text>
          </View>
          <View style={styles.analyticsItem}>
            <Text style={[styles.analyticsValue, { color: theme.colors.text }]}>
              {formatNumber(89)}
            </Text>
            <Text style={[styles.analyticsLabel, { color: theme.colors.textSecondary }]}>
              Active This Month
            </Text>
          </View>
          <View style={styles.analyticsItem}>
            <Text style={[styles.analyticsValue, { color: theme.colors.text }]}>
              {formatCurrency(850)}
            </Text>
            <Text style={[styles.analyticsLabel, { color: theme.colors.textSecondary }]}>
              Avg. Customer Value
            </Text>
          </View>
        </View>
      </Card>
    </View>
    );
  };

  const renderReportContent = () => {
    switch (selectedReport) {
      case 'overview':
        return renderOverviewReport();
      case 'sales':
        return renderSalesReport();
      case 'customers':
        return renderCustomerReport();
      default:
        return renderOverviewReport();
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <LinearGradient
        colors={theme.colors.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={[styles.title, { color: theme.colors.background }]}>
              Reports & Analytics
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.background }]}>
              Business insights and performance metrics
            </Text>
          </View>
          <Button
            title={<Icon name="download" size={20} color={theme.colors.background} />}
            onPress={handleExportReport}
            variant="ghost"
            size="sm"
          />
        </View>
      </LinearGradient>

      {/* Search and Filter Section */}
      <View style={styles.searchSection}>
        <Input
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search reports by name, product, or customer..."
          leftIcon={<Icon name="search" size={20} color={theme.colors.textSecondary} />}
          rightIcon={
            hasActiveFilters() && (
              <TouchableOpacity onPress={clearSearch}>
                <Icon name="clear" size={20} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            )
          }
          style={styles.searchInput}
        />
        
        <View style={styles.filterRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filterChips}>
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  { backgroundColor: dateFilter === 'all' ? theme.colors.primary : theme.colors.card }
                ]}
                onPress={() => setDateFilter('all')}
              >
                <Text style={[
                  styles.filterChipText,
                  { color: dateFilter === 'all' ? '#000' : theme.colors.text }
                ]}>
                  All Time
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  { backgroundColor: dateFilter === 'today' ? theme.colors.primary : theme.colors.card }
                ]}
                onPress={() => setDateFilter('today')}
              >
                <Text style={[
                  styles.filterChipText,
                  { color: dateFilter === 'today' ? '#000' : theme.colors.text }
                ]}>
                  Today
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  { backgroundColor: dateFilter === 'week' ? theme.colors.primary : theme.colors.card }
                ]}
                onPress={() => setDateFilter('week')}
              >
                <Text style={[
                  styles.filterChipText,
                  { color: dateFilter === 'week' ? '#000' : theme.colors.text }
                ]}>
                  This Week
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  { backgroundColor: dateFilter === 'month' ? theme.colors.primary : theme.colors.card }
                ]}
                onPress={() => setDateFilter('month')}
              >
                <Text style={[
                  styles.filterChipText,
                  { color: dateFilter === 'month' ? '#000' : theme.colors.text }
                ]}>
                  This Month
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>

      {/* Period Selector */}
      <View style={styles.periodSection}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Time Period
        </Text>
        <View style={styles.periodChips}>
          {(['today', 'week', 'month', 'year'] as const).map(period => (
            <PeriodChip key={period} period={period} />
          ))}
        </View>
      </View>

      {/* Report Type Selector */}
      <View style={styles.reportTypesSection}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Report Type
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.reportTypesList}>
            <ReportTypeCard
              type="overview"
              title="Overview"
              icon="dashboard"
              description="Complete business summary"
              color={theme.colors.primary}
            />
            <ReportTypeCard
              type="sales"
              title="Sales"
              icon="trending-up"
              description="Sales performance"
              color={theme.colors.success}
            />
            <ReportTypeCard
              type="expenses"
              title="Expenses"
              icon="receipt-long"
              description="Expense breakdown"
              color={theme.colors.error}
            />
            <ReportTypeCard
              type="gst"
              title="GST"
              icon="account-balance"
              description="Tax reports"
              color={theme.colors.warning}
            />
            <ReportTypeCard
              type="customers"
              title="Customers"
              icon="people"
              description="Customer analytics"
              color={theme.colors.info}
            />
          </View>
        </ScrollView>
      </View>

      {/* Report Content */}
      <View style={styles.reportContent}>
        {renderReportContent()}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
    opacity: 0.9,
  },
  periodSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  periodChips: {
    flexDirection: 'row',
    gap: 8,
  },
  periodChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  periodChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  reportTypesSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  reportTypesList: {
    flexDirection: 'row',
    gap: 12,
  },
  reportTypeCard: {
    width: 120,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  reportTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  reportTypeTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  reportTypeDescription: {
    fontSize: 12,
    textAlign: 'center',
  },
  reportContent: {
    paddingHorizontal: 8,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  metricCard: {
    width: (width - 32) / 2,
    minHeight: 100,
  },
  metricTitle: {
    fontSize: 14,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  metricSubtitle: {
    fontSize: 12,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  trendText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 2,
  },
  gstSummary: {
    gap: 12,
  },
  gstRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gstTotal: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#27272A',
  },
  gstLabel: {
    fontSize: 14,
  },
  gstValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#27272A',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
  },
  productQuantity: {
    fontSize: 12,
    marginTop: 2,
  },
  productRevenue: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryBreakdown: {
    gap: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 14,
  },
  categoryAmount: {
    fontSize: 14,
    fontWeight: '500',
  },
  customerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#27272A',
  },
  customerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 14,
    fontWeight: '500',
  },
  customerTransactions: {
    fontSize: 12,
    marginTop: 2,
  },
  customerSpent: {
    fontSize: 14,
    fontWeight: '600',
  },
  analyticsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
  },
  analyticsItem: {
    alignItems: 'center',
  },
  analyticsValue: {
    fontSize: 18,
  },
  analyticsLabel: {
    fontSize: 12,
    color: '#A1A1AA',
  },
  noDataText: {
    textAlign: 'center',
    fontSize: 16,
    fontStyle: 'italic',
    paddingVertical: 20,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    marginBottom: 12,
  },
  filterRow: {
    marginBottom: 8,
  },
  filterChips: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#27272A',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
