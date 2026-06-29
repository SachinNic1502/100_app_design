import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  Share,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface Transaction {
  id: string;
  date: string;
  description: string;
  type: 'credit' | 'debit';
  amount: number;
  balance: number;
  paymentMethod?: string;
  invoice?: string;
}

interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  totalDue: number;
  totalPaid: number;
  lastTransaction: string;
}

export const LedgerDetailsScreen: React.FC = () => {
  const theme = useTheme();
  const [customer] = useState<Customer>({
    id: '1',
    name: 'Rahul Kumar',
    phone: '+91 98765 43210',
    email: 'rahul.kumar@email.com',
    address: '123 Main St, Delhi',
    totalDue: 15000,
    totalPaid: 85000,
    lastTransaction: '2 days ago',
  });

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      date: '2024-01-15',
      description: 'Grocery Purchase - Rice, Wheat, Oil',
      type: 'debit',
      amount: 2500,
      balance: 15000,
      paymentMethod: 'cash',
      invoice: 'INV-001',
    },
    {
      id: '2',
      date: '2024-01-12',
      description: 'Payment Received',
      type: 'credit',
      amount: 5000,
      balance: 12500,
      paymentMethod: 'upi',
    },
    {
      id: '3',
      date: '2024-01-10',
      description: 'Monthly Supplies',
      type: 'debit',
      amount: 3500,
      balance: 17500,
      paymentMethod: 'cash',
      invoice: 'INV-002',
    },
    {
      id: '4',
      date: '2024-01-08',
      description: 'Payment Received',
      type: 'credit',
      amount: 10000,
      balance: 14000,
      paymentMethod: 'bank',
    },
    {
      id: '5',
      date: '2024-01-05',
      description: 'Bulk Order - Festival Supplies',
      type: 'debit',
      amount: 8000,
      balance: 24000,
      paymentMethod: 'card',
      invoice: 'INV-003',
    },
  ]);

  const [selectedPeriod, setSelectedPeriod] = useState<'all' | 'week' | 'month' | 'year'>('all');

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const handleExportPDF = () => {
    Alert.alert(
      'Export Ledger',
      'Export ledger details as PDF?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Export', onPress: () => console.log('Exporting PDF...') },
      ]
    );
  };

  const handleShareWhatsApp = async () => {
    const message = `📋 Ledger Summary for ${customer.name}\n\n` +
      `Total Due: ${formatCurrency(customer.totalDue)}\n` +
      `Total Paid: ${formatCurrency(customer.totalPaid)}\n` +
      `Last Transaction: ${customer.lastTransaction}\n\n` +
      `Contact: ${customer.phone}\n` +
      `Generated from CashCalc App`;

    try {
      await Share.share({
        message,
        title: 'Ledger Summary',
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const handleQuickPayment = () => {
    Alert.alert(
      'Quick Payment',
      'Record payment for this customer?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Add Payment', onPress: () => console.log('Adding payment...') },
      ]
    );
  };

  const TransactionItem = ({ transaction }: { transaction: Transaction }) => {
    const isCredit = transaction.type === 'credit';
    
    return (
      <View style={styles.transactionContainer}>
        <View style={styles.timelineDot} />
        <View style={styles.transactionContent}>
          <Card padding={16} margin={8} radius={12}>
            <View style={styles.transactionHeader}>
              <View style={styles.transactionInfo}>
                <Text style={[styles.transactionDate, { color: theme.colors.textSecondary }]}>
                  {formatDate(transaction.date)}
                </Text>
                <Text style={[styles.transactionDescription, { color: theme.colors.text }]}>
                  {transaction.description}
                </Text>
                {transaction.invoice && (
                  <Text style={[styles.invoiceText, { color: theme.colors.textMuted }]}>
                    Invoice: {transaction.invoice}
                  </Text>
                )}
              </View>
              <View style={styles.transactionAmount}>
                <Text style={[
                  styles.amountText,
                  { color: isCredit ? theme.colors.success : theme.colors.error }
                ]}>
                  {isCredit ? '+' : '-'}{formatCurrency(transaction.amount)}
                </Text>
                <Text style={[styles.balanceText, { color: theme.colors.textSecondary }]}>
                  Bal: {formatCurrency(transaction.balance)}
                </Text>
              </View>
            </View>
            
            {transaction.paymentMethod && (
              <View style={styles.paymentInfo}>
                <Icon name="payment" size={14} color={theme.colors.textMuted} />
                <Text style={[styles.paymentMethod, { color: theme.colors.textMuted }]}>
                  {transaction.paymentMethod.toUpperCase()}
                </Text>
              </View>
            )}
          </Card>
        </View>
      </View>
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

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <LinearGradient
        colors={theme.colors.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={[styles.customerName, { color: theme.colors.background }]}>
              {customer.name}
            </Text>
            <Text style={[styles.customerPhone, { color: theme.colors.background }]}>
              {customer.phone}
            </Text>
          </View>
          <View style={styles.headerActions}>
            <Button
              title={<Icon name="share" size={20} color={theme.colors.background} />}
              onPress={handleShareWhatsApp}
              variant="ghost"
              size="sm"
            />
            <Button
              title={<Icon name="picture-as-pdf" size={20} color={theme.colors.background} />}
              onPress={handleExportPDF}
              variant="ghost"
              size="sm"
            />
          </View>
        </View>
      </LinearGradient>

      {/* Customer Summary */}
      <Card padding={20} margin={16} radius={16} style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
              Total Due
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.error }]}>
              {formatCurrency(customer.totalDue)}
            </Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
              Total Paid
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.success }]}>
              {formatCurrency(customer.totalPaid)}
            </Text>
          </View>
        </View>
        
        <View style={styles.summaryDivider} />
        
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
              Last Transaction
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
              {customer.lastTransaction}
            </Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
              Total Transactions
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
              {transactions.length}
            </Text>
          </View>
        </View>
      </Card>

      {/* Period Filter */}
      <View style={styles.periodSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.periodChips}>
            {(['all', 'week', 'month', 'year'] as const).map(period => (
              <PeriodChip key={period} period={period} />
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Transaction List */}
      <View style={styles.transactionsSection}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Transaction History
        </Text>
        <FlatList
          data={transactions}
          renderItem={({ item }) => <TransactionItem transaction={item} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* Quick Action Button */}
      <TouchableOpacity
        style={[styles.quickPaymentButton, { backgroundColor: theme.colors.primary }]}
        onPress={handleQuickPayment}
      >
        <Icon name="payments" size={20} color="#000" />
        <Text style={[styles.quickPaymentText, { color: '#000' }]}>
          Quick Payment
        </Text>
      </TouchableOpacity>
    </View>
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
  customerName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  customerPhone: {
    fontSize: 16,
    marginTop: 4,
    opacity: 0.9,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  summaryCard: {
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryItem: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#27272A',
    marginVertical: 16,
  },
  periodSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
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
  transactionsSection: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  listContainer: {
    paddingBottom: 100,
  },
  transactionContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FACC15',
    marginTop: 20,
    marginRight: 8,
  },
  transactionContent: {
    flex: 1,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDate: {
    fontSize: 14,
    marginBottom: 4,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  invoiceText: {
    fontSize: 12,
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  balanceText: {
    fontSize: 12,
  },
  paymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  paymentMethod: {
    fontSize: 12,
  },
  quickPaymentButton: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  quickPaymentText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
