import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface DashboardStats {
  totalSales: number;
  cashInHand: number;
  pendingUdhar: number;
  dailyIncome: number;
  expenses: number;
}

interface QuickAction {
  id: string;
  title: string;
  icon: string;
  color: string;
  onPress: () => void;
}

export const DashboardScreen: React.FC = () => {
  const theme = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState<DashboardStats>({
    totalSales: 125000,
    cashInHand: 45000,
    pendingUdhar: 18000,
    dailyIncome: 8500,
    expenses: 3200,
  });

  const quickActions: QuickAction[] = [
    {
      id: 'sale',
      title: 'Add Sale',
      icon: 'add-shopping-cart',
      color: theme.colors.success,
      onPress: () => console.log('Add Sale pressed'),
    },
    {
      id: 'expense',
      title: 'Add Expense',
      icon: 'receipt-long',
      color: theme.colors.error,
      onPress: () => console.log('Add Expense pressed'),
    },
    {
      id: 'customer',
      title: 'Add Customer',
      icon: 'person-add',
      color: theme.colors.info,
      onPress: () => console.log('Add Customer pressed'),
    },
    {
      id: 'invoice',
      title: 'Create Invoice',
      icon: 'description',
      color: theme.colors.warning,
      onPress: () => console.log('Create Invoice pressed'),
    },
  ];

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const StatCard = ({ 
    title, 
    value, 
    icon, 
    color, 
    trend 
  }: { 
    title: string; 
    value: string; 
    icon: string; 
    color: string; 
    trend?: number;
  }) => (
    <Card padding={16} margin={8} radius={16}>
      <View style={styles.statHeader}>
        <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
          <Icon name={icon} size={24} color={color} />
        </View>
        {trend && (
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
      </View>
      <Text style={[styles.statValue, { color: theme.colors.text }]}>
        {value}
      </Text>
      <Text style={[styles.statTitle, { color: theme.colors.textSecondary }]}>
        {title}
      </Text>
    </Card>
  );

  const QuickActionCard = ({ action }: { action: QuickAction }) => (
    <Card
      padding={20}
      margin={8}
      radius={16}
      onPress={action.onPress}
      style={styles.quickActionCard}
    >
      <View style={[styles.quickActionIcon, { backgroundColor: action.color + '20' }]}>
        <Icon name={action.icon} size={28} color={action.color} />
      </View>
      <Text style={[styles.quickActionTitle, { color: theme.colors.text }]}>
        {action.title}
      </Text>
    </Card>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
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
            <Text style={[styles.greeting, { color: theme.colors.background }]}>
              Good Morning! 👋
            </Text>
            <Text style={[styles.businessName, { color: theme.colors.background }]}>
              My Business Store
            </Text>
          </View>
          <View style={styles.headerActions}>
            <Button
              title="📊"
              onPress={() => console.log('Reports pressed')}
              variant="ghost"
              size="sm"
            />
          </View>
        </View>
      </LinearGradient>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          title="Total Sales"
          value={formatCurrency(stats.totalSales)}
          icon="trending-up"
          color={theme.colors.success}
          trend={12.5}
        />
        <StatCard
          title="Cash in Hand"
          value={formatCurrency(stats.cashInHand)}
          icon="account-balance-wallet"
          color={theme.colors.primary}
          trend={8.2}
        />
        <StatCard
          title="Pending Udhar"
          value={formatCurrency(stats.pendingUdhar)}
          icon="account-balance"
          color={theme.colors.error}
          trend={-5.1}
        />
        <StatCard
          title="Daily Income"
          value={formatCurrency(stats.dailyIncome)}
          icon="today"
          color={theme.colors.info}
          trend={15.8}
        />
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Quick Actions
        </Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <QuickActionCard key={action.id} action={action} />
          ))}
        </View>
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Recent Transactions
          </Text>
          <Button
            title="View All"
            onPress={() => console.log('View all transactions')}
            variant="ghost"
            size="sm"
          />
        </View>
        
        <Card margin={8} radius={16}>
          {[
            { id: 1, customer: 'Rahul Kumar', amount: 2500, type: 'sale', time: '2 hours ago' },
            { id: 2, customer: 'Priya Sharma', amount: 1200, type: 'payment', time: '3 hours ago' },
            { id: 3, customer: 'Amit Singh', amount: 800, type: 'expense', time: '5 hours ago' },
          ].map((transaction) => (
            <View key={transaction.id} style={styles.transactionItem}>
              <View style={styles.transactionLeft}>
                <View style={[
                  styles.transactionIcon,
                  { 
                    backgroundColor: 
                      transaction.type === 'sale' ? theme.colors.success + '20' :
                      transaction.type === 'payment' ? theme.colors.info + '20' :
                      theme.colors.error + '20'
                  }
                ]}>
                  <Icon 
                    name={
                      transaction.type === 'sale' ? 'shopping-cart' :
                      transaction.type === 'payment' ? 'account-balance' :
                      'receipt-long'
                    } 
                    size={20} 
                    color={
                      transaction.type === 'sale' ? theme.colors.success :
                      transaction.type === 'payment' ? theme.colors.info :
                      theme.colors.error
                    } 
                  />
                </View>
                <View>
                  <Text style={[styles.transactionCustomer, { color: theme.colors.text }]}>
                    {transaction.customer}
                  </Text>
                  <Text style={[styles.transactionTime, { color: theme.colors.textMuted }]}>
                    {transaction.time}
                  </Text>
                </View>
              </View>
              <Text style={[
                styles.transactionAmount,
                { 
                  color: 
                    transaction.type === 'sale' || transaction.type === 'payment' 
                      ? theme.colors.success 
                      : theme.colors.error 
                }
              ]}>
                {transaction.type === 'expense' ? '-' : '+'}{formatCurrency(transaction.amount)}
              </Text>
            </View>
          ))}
        </Card>
      </View>

      {/* Cash Counter Summary */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Cash Counter
          </Text>
          <Button
            title="View Details"
            onPress={() => console.log('View cash counter')}
            variant="ghost"
            size="sm"
          />
        </View>
        
        <Card margin={8} radius={16} padding={20}>
          <View style={styles.cashSummary}>
            <View style={styles.cashItem}>
              <Text style={[styles.cashLabel, { color: theme.colors.textSecondary }]}>
                Opening Balance
              </Text>
              <Text style={[styles.cashValue, { color: theme.colors.text }]}>
                {formatCurrency(35000)}
              </Text>
            </View>
            <View style={styles.cashItem}>
              <Text style={[styles.cashLabel, { color: theme.colors.textSecondary }]}>
                Total Sales
              </Text>
              <Text style={[styles.cashValue, { color: theme.colors.success }]}>
                +{formatCurrency(12000)}
              </Text>
            </View>
            <View style={styles.cashItem}>
              <Text style={[styles.cashLabel, { color: theme.colors.textSecondary }]}>
                Expenses
              </Text>
              <Text style={[styles.cashValue, { color: theme.colors.error }]}>
                -{formatCurrency(2000)}
              </Text>
            </View>
            <View style={[styles.cashItem, styles.cashItemBorder]}>
              <Text style={[styles.cashLabel, { color: theme.colors.textSecondary }]}>
                Closing Balance
              </Text>
              <Text style={[styles.cashValue, { color: theme.colors.primary }]}>
                {formatCurrency(stats.cashInHand)}
              </Text>
            </View>
          </View>
        </Card>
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
    paddingBottom: 30,
    paddingHorizontal: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: 16,
    opacity: 0.9,
  },
  businessName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  headerActions: {
    flexDirection: 'row',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
    marginBottom: 24,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  quickActionCard: {
    width: (width - 48) / 2,
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#27272A',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionCustomer: {
    fontSize: 16,
    fontWeight: '500',
  },
  transactionTime: {
    fontSize: 12,
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  cashSummary: {
    gap: 16,
  },
  cashItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cashItemBorder: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#27272A',
  },
  cashLabel: {
    fontSize: 14,
  },
  cashValue: {
    fontSize: 16,
    fontWeight: '600',
  },
});
