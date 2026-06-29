import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  LedgerDetails: { customerId: string };
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');

interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  balance: number;
  totalDue: number;
  lastTransaction: string;
  status: 'active' | 'inactive';
  avatar?: string;
}

export const CustomerListScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: '1',
      name: 'Rahul Kumar',
      phone: '+91 98765 43210',
      email: 'rahul.kumar@email.com',
      balance: 15000,
      totalDue: 15000,
      lastTransaction: '2 days ago',
      status: 'active',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      phone: '+91 87654 32109',
      balance: 12000,
      totalDue: 8000,
      lastTransaction: '1 day ago',
      status: 'active',
    },
    {
      id: '3',
      name: 'Amit Singh',
      phone: '+91 76543 21098',
      balance: -2000,
      totalDue: 0,
      lastTransaction: '3 days ago',
      status: 'active',
    },
    {
      id: '4',
      name: 'Sneha Patel',
      phone: '+91 65432 10987',
      balance: 8000,
      totalDue: 5000,
      lastTransaction: '1 week ago',
      status: 'active',
    },
  ]);

  const [searchText, setSearchText] = useState('');
  const [filter, setFilter] = useState<'all' | 'due' | 'overdue'>('all');

  useEffect(() => {
    // In a real app, fetch customers from API
  }, []);

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         customer.phone.includes(searchText);
    
    if (filter === 'due') {
      return matchesSearch && customer.totalDue > 0;
    } else if (filter === 'overdue') {
      return matchesSearch && customer.totalDue > 0 && customer.lastTransaction.includes('day');
    }
    return matchesSearch;
  });

  const formatCurrency = (amount: number) => {
    return `₹${Math.abs(amount).toLocaleString('en-IN')}`;
  };

  const handleCustomerPress = (customer: Customer) => {
    // Navigate to customer details
    navigation.navigate('LedgerDetails', { customerId: customer.id });
  };

  const handleAddCustomer = () => {
    console.log('Add new customer');
  };

  const handleQuickPayment = (customerId: string) => {
    Alert.alert(
      'Quick Payment',
      'Do you want to record a payment for this customer?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Pay Now', onPress: () => console.log('Quick payment for:', customerId) },
      ]
    );
  };

  const CustomerCard = ({ customer }: { customer: Customer }) => (
    <Card
      padding={16}
      margin={8}
      radius={12}
      onPress={() => handleCustomerPress(customer)}
      style={styles.customerCard}
    >
      <View style={styles.customerHeader}>
        <View style={styles.customerInfo}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {customer.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.customerDetails}>
            <Text style={[styles.customerName, { color: theme.colors.text }]}>
              {customer.name}
            </Text>
            <Text style={[styles.customerPhone, { color: theme.colors.textSecondary }]}>
              {customer.phone}
            </Text>
            <Text style={[styles.lastTransaction, { color: theme.colors.textMuted }]}>
              {customer.lastTransaction}
            </Text>
          </View>
        </View>
        <View style={styles.customerStatus}>
          <View style={[
            styles.statusDot,
            { backgroundColor: customer.status === 'active' ? theme.colors.success : theme.colors.error }
          ]} />
        </View>
      </View>

      <View style={styles.balanceSection}>
        <View style={styles.balanceRow}>
          <Text style={[styles.balanceLabel, { color: theme.colors.textSecondary }]}>
            Balance
          </Text>
          <Text style={[
            styles.balanceValue,
            { 
              color: customer.balance >= 0 ? theme.colors.text : theme.colors.error 
            }
          ]}>
            {customer.balance >= 0 ? '+' : '-'}{formatCurrency(customer.balance)}
          </Text>
        </View>
        
        <View style={styles.dueRow}>
          <Text style={[styles.dueLabel, { color: theme.colors.textSecondary }]}>
            Due Amount
          </Text>
          <Text style={[styles.dueValue, { color: theme.colors.warning }]}>
            {formatCurrency(customer.totalDue)}
          </Text>
        </View>
      </View>

      {customer.totalDue > 0 && (
        <Button
          title="Quick Payment"
          onPress={() => handleQuickPayment(customer.id)}
          size="sm"
          style={styles.quickPayButton}
        />
      )}
    </Card>
  );

  const FilterButton = ({ 
    label, 
    value, 
    count 
  }: { 
    label: string; 
    value: typeof filter; 
    count: number;
  }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        { 
          backgroundColor: filter === value ? theme.colors.primary : theme.colors.card,
          borderColor: filter === value ? theme.colors.primary : theme.colors.border,
        }
      ]}
      onPress={() => setFilter(value)}
    >
      <Text style={[
        styles.filterText,
        { 
          color: filter === value ? '#000' : theme.colors.text 
        }
      ]}>
        {label}
      </Text>
      {count > 0 && (
        <View style={styles.filterBadge}>
          <Text style={styles.filterBadgeText}>{count}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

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
            <Text style={[styles.headerTitle, { color: theme.colors.background }]}>
              Customer Ledger
            </Text>
            <Text style={[styles.headerSubtitle, { color: theme.colors.background }]}>
              Manage customer accounts and transactions
            </Text>
          </View>
          <Button
            title={<Icon name="add" size={20} color={theme.colors.background} />}
            onPress={handleAddCustomer}
            variant="ghost"
            size="sm"
          />
        </View>
      </LinearGradient>

      {/* Search and Filter */}
      <View style={styles.searchSection}>
        <Input
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search customers by name or phone..."
          leftIcon={<Icon name="search" size={20} color={theme.colors.textSecondary} />}
          style={styles.searchInput}
        />
        
        <View style={styles.filterContainer}>
          <FilterButton
            label="All"
            value="all"
            count={customers.length}
          />
          <FilterButton
            label="Due"
            value="due"
            count={customers.filter(c => c.totalDue > 0).length}
          />
          <FilterButton
            label="Overdue"
            value="overdue"
            count={customers.filter(c => c.totalDue > 0 && c.lastTransaction.includes('day')).length}
          />
        </View>
      </View>

      {/* Customer List */}
      <FlatList
        data={filteredCustomers}
        renderItem={({ item }) => <CustomerCard customer={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Icon name="people" size={48} color={theme.colors.textMuted} />
            <Text style={[styles.emptyText, { color: theme.colors.textMuted }]}>
              No customers found
            </Text>
            <Text style={[styles.emptySubtext, { color: theme.colors.textMuted }]}>
              {searchText ? 'Try a different search term' : 'Add your first customer to get started'}
            </Text>
          </View>
        )}
      />

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={handleAddCustomer}
      >
        <Icon name="add" size={24} color="#000" />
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
    paddingBottom: 30,
    paddingHorizontal: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.9,
    marginTop: 4,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchInput: {
    marginBottom: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    position: 'relative',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  filterBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBadgeText: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: 'bold',
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingBottom: 80,
  },
  customerCard: {
    minHeight: 140,
  },
  customerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  customerInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FACC15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  customerDetails: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  customerPhone: {
    fontSize: 14,
    marginBottom: 2,
  },
  lastTransaction: {
    fontSize: 12,
  },
  customerStatus: {
    alignItems: 'flex-start',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  balanceSection: {
    gap: 8,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
  },
  balanceValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  dueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dueLabel: {
    fontSize: 14,
  },
  dueValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  quickPayButton: {
    marginTop: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});
