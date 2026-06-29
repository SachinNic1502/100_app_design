import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  totalSpent: number;
  totalDue: number;
  loyaltyPoints: number;
  walletBalance: number;
  transactions: number;
  joinDate: string;
  lastTransaction: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  avatar?: string;
}

interface Transaction {
  id: string;
  customerId: string;
  date: string;
  amount: number;
  type: 'purchase' | 'payment' | 'refund';
  description: string;
}

export const CustomerManagementScreen: React.FC = () => {
  const theme = useTheme();
  const [searchText, setSearchText] = useState('');
  const [selectedTier, setSelectedTier] = useState<'all' | 'bronze' | 'silver' | 'gold' | 'platinum'>('all');
  const [showAddCustomer, setShowAddCustomer] = useState(false);

  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: '1',
      name: 'Rahul Kumar',
      phone: '+91 98765 43210',
      email: 'rahul.kumar@email.com',
      address: '123 Main St, Delhi',
      totalSpent: 125000,
      totalDue: 15000,
      loyaltyPoints: 1250,
      walletBalance: 2500,
      transactions: 45,
      joinDate: '2023-01-15',
      lastTransaction: '2 days ago',
      tier: 'gold',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      phone: '+91 87654 32109',
      email: 'priya.sharma@email.com',
      totalSpent: 85000,
      totalDue: 5000,
      loyaltyPoints: 850,
      walletBalance: 1000,
      transactions: 28,
      joinDate: '2023-03-20',
      lastTransaction: '1 week ago',
      tier: 'silver',
    },
    {
      id: '3',
      name: 'Amit Singh',
      phone: '+91 76543 21098',
      totalSpent: 45000,
      totalDue: 8000,
      loyaltyPoints: 450,
      walletBalance: 500,
      transactions: 18,
      joinDate: '2023-06-10',
      lastTransaction: '3 days ago',
      tier: 'bronze',
    },
    {
      id: '4',
      name: 'Sneha Patel',
      phone: '+91 65432 10987',
      email: 'sneha.patel@email.com',
      totalSpent: 185000,
      totalDue: 0,
      loyaltyPoints: 1850,
      walletBalance: 5000,
      transactions: 62,
      joinDate: '2022-11-05',
      lastTransaction: '1 day ago',
      tier: 'platinum',
    },
    {
      id: '5',
      name: 'Vikram Reddy',
      phone: '+91 54321 09876',
      totalSpent: 35000,
      totalDue: 12000,
      loyaltyPoints: 350,
      walletBalance: 0,
      transactions: 12,
      joinDate: '2023-08-15',
      lastTransaction: '2 weeks ago',
      tier: 'bronze',
    },
  ]);

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         customer.phone.includes(searchText) ||
                         (customer.email && customer.email.toLowerCase().includes(searchText.toLowerCase()));
    const matchesTier = selectedTier === 'all' || customer.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getTierInfo = (tier: string) => {
    switch (tier) {
      case 'platinum':
        return { color: '#E5E7EB', label: 'Platinum', minSpent: 150000 };
      case 'gold':
        return { color: '#FCD34D', label: 'Gold', minSpent: 75000 };
      case 'silver':
        return { color: '#9CA3AF', label: 'Silver', minSpent: 25000 };
      case 'bronze':
        return { color: '#CD7F32', label: 'Bronze', minSpent: 0 };
      default:
        return { color: '#9CA3AF', label: 'Bronze', minSpent: 0 };
    }
  };

  const handleCustomerPress = (customer: Customer) => {
    const tierInfo = getTierInfo(customer.tier);
    Alert.alert(
      customer.name,
      `Phone: ${customer.phone}\nEmail: ${customer.email || 'N/A'}\n\n` +
      `Total Spent: ${formatCurrency(customer.totalSpent)}\n` +
      `Total Due: ${formatCurrency(customer.totalDue)}\n` +
      `Loyalty Points: ${customer.loyaltyPoints}\n` +
      `Wallet Balance: ${formatCurrency(customer.walletBalance)}\n` +
      `Tier: ${tierInfo.label}\n\n` +
      `Transactions: ${customer.transactions}\n` +
      `Member Since: ${customer.joinDate}`,
      [
        { text: 'View Ledger', onPress: () => console.log('View ledger for:', customer.id) },
        { text: 'Add Payment', onPress: () => console.log('Add payment for:', customer.id) },
        { text: 'Edit Customer', onPress: () => console.log('Edit customer:', customer.id) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleAddCustomer = () => {
    Alert.alert('Add Customer', 'Open customer registration form?');
  };

  const handleLoyaltyReward = (customer: Customer) => {
    Alert.alert(
      'Loyalty Rewards',
      `Redeem ${customer.loyaltyPoints} points for ${customer.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Redeem', onPress: () => console.log('Redeeming points...') },
      ]
    );
  };

  const handleWalletTopup = (customer: Customer) => {
    Alert.alert(
      'Wallet Top-up',
      `Add money to ${customer.name}'s wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Add Money', onPress: () => console.log('Adding to wallet...') },
      ]
    );
  };

  const CustomerCard = ({ customer }: { customer: Customer }) => {
    const tierInfo = getTierInfo(customer.tier);
    const hasDue = customer.totalDue > 0;

    return (
      <Card
        padding={16}
        margin={8}
        radius={12}
        onPress={() => handleCustomerPress(customer)}
        style={styles.customerCard}
      >
        <View style={styles.customerHeader}>
          <View style={styles.customerInfo}>
            <View style={styles.customerNameContainer}>
              <Text style={[styles.customerName, { color: theme.colors.text }]}>
                {customer.name}
              </Text>
              <View style={[styles.tierBadge, { backgroundColor: tierInfo.color + '20' }]}>
                <Text style={[styles.tierText, { color: tierInfo.color }]}>
                  {tierInfo.label}
                </Text>
              </View>
            </View>
            <Text style={[styles.customerPhone, { color: theme.colors.textSecondary }]}>
              {customer.phone}
            </Text>
            {customer.email && (
              <Text style={[styles.customerEmail, { color: theme.colors.textMuted }]}>
                {customer.email}
              </Text>
            )}
          </View>
          
          <View style={styles.customerStats}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: theme.colors.text }]}>
                {customer.transactions}
              </Text>
              <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                Orders
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: theme.colors.primary }]}>
                {customer.loyaltyPoints}
              </Text>
              <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                Points
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.financialSummary}>
          <View style={styles.financialItem}>
            <Text style={[styles.financialLabel, { color: theme.colors.textSecondary }]}>
              Total Spent
            </Text>
            <Text style={[styles.financialValue, { color: theme.colors.success }]}>
              {formatCurrency(customer.totalSpent)}
            </Text>
          </View>
          
          <View style={styles.financialItem}>
            <Text style={[styles.financialLabel, { color: theme.colors.textSecondary }]}>
              Wallet Balance
            </Text>
            <Text style={[styles.financialValue, { color: theme.colors.info }]}>
              {formatCurrency(customer.walletBalance)}
            </Text>
          </View>
          
          {hasDue && (
            <View style={styles.financialItem}>
              <Text style={[styles.financialLabel, { color: theme.colors.textSecondary }]}>
                Due Amount
              </Text>
              <Text style={[styles.financialValue, { color: theme.colors.error }]}>
                {formatCurrency(customer.totalDue)}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.customerActions}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.primary + '20' }]}
            onPress={() => handleLoyaltyReward(customer)}
          >
            <Icon name="card-giftcard" size={16} color={theme.colors.primary} />
            <Text style={[styles.actionText, { color: theme.colors.primary }]}>
              Rewards
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.info + '20' }]}
            onPress={() => handleWalletTopup(customer)}
          >
            <Icon name="account-balance-wallet" size={16} color={theme.colors.info} />
            <Text style={[styles.actionText, { color: theme.colors.info }]}>
              Wallet
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.success + '20' }]}
            onPress={() => console.log('View history for:', customer.id)}
          >
            <Icon name="history" size={16} color={theme.colors.success} />
            <Text style={[styles.actionText, { color: theme.colors.success }]}>
              History
            </Text>
          </TouchableOpacity>
        </View>
      </Card>
    );
  };

  const TierChip = ({ tier }: { tier: typeof selectedTier }) => {
    const isSelected = selectedTier === tier;
    const tierInfo = getTierInfo(tier);
    const count = tier === 'all' 
      ? customers.length 
      : customers.filter(c => c.tier === tier).length;

    return (
      <TouchableOpacity
        style={[
          styles.tierChip,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          }
        ]}
        onPress={() => setSelectedTier(tier)}
      >
        <Text style={[
          styles.tierChipText,
          { color: isSelected ? '#000' : theme.colors.text }
        ]}>
          {tier === 'all' ? 'All' : tierInfo.label} ({count})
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
            <Text style={[styles.title, { color: theme.colors.background }]}>
              Customer Management
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.background }]}>
              {customers.length} customers • Manage relationships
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

      {/* Search */}
      <View style={styles.searchSection}>
        <Input
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search customers by name, phone, or email..."
          leftIcon={<Icon name="search" size={20} color={theme.colors.textSecondary} />}
          style={styles.searchInput}
        />
      </View>

      {/* Tier Filter */}
      <View style={styles.tierSection}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Customer Tiers
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.tierChips}>
            {(['all', 'platinum', 'gold', 'silver', 'bronze'] as const).map(tier => (
              <TierChip key={tier} tier={tier} />
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Customer Stats */}
      <View style={styles.statsSection}>
        <View style={styles.statsGrid}>
          <Card style={[styles.statCard, { backgroundColor: theme.colors.card }] as any}>
            <Text style={[styles.statCardValue, { color: theme.colors.text }]}>
              {customers.length}
            </Text>
            <Text style={[styles.statCardLabel, { color: theme.colors.textSecondary }]}>
              Total Customers
            </Text>
          </Card>
          
          <Card style={[styles.statCard, { backgroundColor: theme.colors.card }] as any}>
            <Text style={[styles.statCardValue, { color: theme.colors.success }]}>
              {formatCurrency(customers.reduce((sum, c) => sum + c.totalSpent, 0))}
            </Text>
            <Text style={[styles.statCardLabel, { color: theme.colors.textSecondary }]}>
              Total Revenue
            </Text>
          </Card>
          
          <Card style={[styles.statCard, { backgroundColor: theme.colors.card }] as any}>
            <Text style={[styles.statCardValue, { color: theme.colors.error }]}>
              {formatCurrency(customers.reduce((sum, c) => sum + c.totalDue, 0))}
            </Text>
            <Text style={[styles.statCardLabel, { color: theme.colors.textSecondary }]}>
              Total Due
            </Text>
          </Card>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
    opacity: 0.9,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchInput: {
    marginBottom: 12,
  },
  tierSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  tierChips: {
    flexDirection: 'row',
    gap: 8,
  },
  tierChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  tierChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  statsSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statCardValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statCardLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingBottom: 80,
  },
  customerCard: {
    minHeight: 180,
  },
  customerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  customerInfo: {
    flex: 1,
  },
  customerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  tierBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tierText: {
    fontSize: 12,
    fontWeight: '500',
  },
  customerPhone: {
    fontSize: 14,
    marginBottom: 2,
  },
  customerEmail: {
    fontSize: 12,
  },
  customerStats: {
    alignItems: 'flex-end',
  },
  statItem: {
    alignItems: 'center',
    marginLeft: 16,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  statLabel: {
    fontSize: 12,
  },
  financialSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#27272A',
  },
  financialItem: {
    alignItems: 'center',
  },
  financialLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  financialValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  customerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    marginHorizontal: 2,
    borderRadius: 8,
    gap: 4,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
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
});
