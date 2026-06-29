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

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'payment_due' | 'stock_alert' | 'payment_received' | 'system' | 'low_balance' | 'expense_reminder';
  timestamp: string;
  read: boolean;
  priority: 'high' | 'medium' | 'low';
  actionText?: string;
  actionUrl?: string;
  customerName?: string;
  productName?: string;
  amount?: number;
}

export const NotificationsScreen: React.FC = () => {
  const theme = useTheme();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread' | 'payment' | 'stock' | 'system'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Payment Due Reminder',
      message: 'Rahul Kumar has a payment of ₹15,000 due tomorrow',
      type: 'payment_due',
      timestamp: '2 hours ago',
      read: false,
      priority: 'high',
      actionText: 'Send Reminder',
      customerName: 'Rahul Kumar',
      amount: 15000,
    },
    {
      id: '2',
      title: 'Low Stock Alert',
      message: 'Cooking Oil 1L is running low on stock (8 units remaining)',
      type: 'stock_alert',
      timestamp: '4 hours ago',
      read: false,
      priority: 'high',
      actionText: 'Reorder',
      productName: 'Cooking Oil 1L',
    },
    {
      id: '3',
      title: 'Payment Received',
      message: 'Priya Sharma paid ₹5,000 via UPI',
      type: 'payment_received',
      timestamp: '6 hours ago',
      read: true,
      priority: 'medium',
      customerName: 'Priya Sharma',
      amount: 5000,
    },
    {
      id: '4',
      title: 'System Update',
      message: 'CashCalc app updated to version 1.0.1 with new features',
      type: 'system',
      timestamp: '1 day ago',
      read: true,
      priority: 'low',
      actionText: 'View Details',
    },
    {
      id: '5',
      title: 'Low Balance Alert',
      message: 'Your wallet balance is below ₹100. Current balance: ₹85',
      type: 'low_balance',
      timestamp: '1 day ago',
      read: false,
      priority: 'medium',
      actionText: 'Add Money',
    },
    {
      id: '6',
      title: 'Expense Reminder',
      message: 'Monthly rent payment of ₹15,000 is due in 3 days',
      type: 'expense_reminder',
      timestamp: '2 days ago',
      read: true,
      priority: 'high',
      amount: 15000,
    },
    {
      id: '7',
      title: 'Stock Alert',
      message: 'Biscuits Packet is out of stock',
      type: 'stock_alert',
      timestamp: '3 days ago',
      read: true,
      priority: 'high',
      actionText: 'Update Stock',
      productName: 'Biscuits Packet',
    },
    {
      id: '8',
      title: 'Payment Received',
      message: 'Amit Singh paid ₹8,000 in cash',
      type: 'payment_received',
      timestamp: '3 days ago',
      read: true,
      priority: 'medium',
      customerName: 'Amit Singh',
      amount: 8000,
    },
  ]);

  const filteredNotifications = notifications.filter(notification => {
    switch (selectedFilter) {
      case 'unread':
        return !notification.read;
      case 'payment':
        return notification.type === 'payment_due' || notification.type === 'payment_received';
      case 'stock':
        return notification.type === 'stock_alert';
      case 'system':
        return notification.type === 'system' || notification.type === 'low_balance' || notification.type === 'expense_reminder';
      default:
        return true;
    }
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'payment_due':
        return 'payment';
      case 'stock_alert':
        return 'inventory';
      case 'payment_received':
        return 'payments';
      case 'system':
        return 'system-update';
      case 'low_balance':
        return 'account-balance-wallet';
      case 'expense_reminder':
        return 'receipt-long';
      default:
        return 'notifications';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'payment_due':
        return theme.colors.error;
      case 'stock_alert':
        return theme.colors.warning;
      case 'payment_received':
        return theme.colors.success;
      case 'system':
        return theme.colors.info;
      case 'low_balance':
        return theme.colors.warning;
      case 'expense_reminder':
        return theme.colors.error;
      default:
        return theme.colors.textSecondary;
    }
  };

  const handleNotificationPress = (notification: Notification) => {
    // Mark as read
    setNotifications(prev => 
      prev.map(n => n.id === notification.id ? { ...n, read: true } : n)
    );

    // Handle action
    if (notification.actionText) {
      Alert.alert(
        notification.title,
        notification.message,
        [
          { text: 'Dismiss', style: 'cancel' },
          { text: notification.actionText, onPress: () => {
            console.log('Action pressed for:', notification.id);
            Alert.alert('Success', `${notification.actionText} action completed`);
          }},
        ]
      );
    } else {
      Alert.alert(notification.title, notification.message);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    Alert.alert('Success', 'All notifications marked as read');
  };

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Notifications',
      'Are you sure you want to clear all notifications?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: () => {
          setNotifications([]);
          Alert.alert('Success', 'All notifications cleared');
        }},
      ]
    );
  };

  const NotificationItem = ({ notification }: { notification: Notification }) => {
    const iconColor = getNotificationColor(notification.type);
    const icon = getNotificationIcon(notification.type);

    return (
      <TouchableOpacity
        style={[
          styles.notificationItem,
          { 
            backgroundColor: notification.read ? theme.colors.card : theme.colors.card,
            borderLeftColor: iconColor,
            borderLeftWidth: notification.read ? 0 : 4,
          }
        ]}
        onPress={() => handleNotificationPress(notification)}
      >
        <View style={styles.notificationContent}>
          <View style={styles.notificationHeader}>
            <View style={[styles.notificationIcon, { backgroundColor: iconColor + '20' }]}>
              <Icon name={icon} size={20} color={iconColor} />
            </View>
            <View style={styles.notificationInfo}>
              <View style={styles.notificationTitleContainer}>
                <Text style={[
                  styles.notificationTitle,
                  { 
                    color: theme.colors.text,
                    fontWeight: notification.read ? '500' : '600',
                  }
                ]}>
                  {notification.title}
                </Text>
                {!notification.read && (
                  <View style={[styles.unreadDot, { backgroundColor: theme.colors.primary }]} />
                )}
              </View>
              <Text style={[styles.notificationTime, { color: theme.colors.textMuted }]}>
                {notification.timestamp}
              </Text>
            </View>
            <View style={styles.priorityIndicator}>
              {notification.priority === 'high' && (
                <Icon name="priority-high" size={16} color={theme.colors.error} />
              )}
            </View>
          </View>
          
          <Text style={[styles.notificationMessage, { color: theme.colors.textSecondary }]}>
            {notification.message}
          </Text>
          
          {notification.actionText && (
            <View style={styles.actionContainer}>
              <Text style={[styles.actionText, { color: theme.colors.primary }]}>
                {notification.actionText}
              </Text>
              <Icon name="arrow-forward" size={16} color={theme.colors.primary} />
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const FilterChip = ({ filter }: { filter: typeof selectedFilter }) => {
    const isSelected = selectedFilter === filter;
    const count = filter === 'all' 
      ? notifications.length 
      : filter === 'unread'
      ? unreadCount
      : notifications.filter(n => {
          switch (filter) {
            case 'payment':
              return n.type === 'payment_due' || n.type === 'payment_received';
            case 'stock':
              return n.type === 'stock_alert';
            case 'system':
              return n.type === 'system' || n.type === 'low_balance' || n.type === 'expense_reminder';
            default:
              return false;
          }
        }).length;

    return (
      <TouchableOpacity
        style={[
          styles.filterChip,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          }
        ] as any}
        onPress={() => setSelectedFilter(filter)}
      >
        <Text style={[
          styles.filterChipText,
          { color: isSelected ? '#000' : theme.colors.text }
        ]}>
          {filter.charAt(0).toUpperCase() + filter.slice(1)} ({count})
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
              Notifications
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.background }]}>
              {unreadCount} unread • {notifications.length} total
            </Text>
          </View>
          <View style={styles.headerActions}>
            <Button
              title={<Icon name="done-all" size={20} color={theme.colors.background} />}
              onPress={handleMarkAllRead}
              variant="ghost"
              size="sm"
            />
            <Button
              title={<Icon name="clear-all" size={20} color={theme.colors.background} />}
              onPress={handleClearAll}
              variant="ghost"
              size="sm"
            />
          </View>
        </View>
      </LinearGradient>

      {/* Filter Chips */}
      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterChips}>
            {(['all', 'unread', 'payment', 'stock', 'system'] as const).map(filter => (
              <FilterChip key={filter} filter={filter} />
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Notifications List */}
      <FlatList
        data={filteredNotifications}
        renderItem={({ item }) => <NotificationItem notification={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Icon name="notifications-none" size={48} color={theme.colors.textMuted} />
            <Text style={[styles.emptyText, { color: theme.colors.textMuted }]}>
              No notifications
            </Text>
            <Text style={[styles.emptySubtext, { color: theme.colors.textMuted }]}>
              {selectedFilter !== 'all' 
                ? `No ${selectedFilter} notifications found` 
                : 'You\'re all caught up!'
              }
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
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  filterSection: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  filterChips: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingBottom: 80,
  },
  notificationItem: {
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 12,
    padding: 16,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationInfo: {
    flex: 1,
  },
  notificationTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  notificationTitle: {
    fontSize: 16,
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
  },
  notificationTime: {
    fontSize: 12,
  },
  priorityIndicator: {
    marginLeft: 8,
  },
  notificationMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
    marginRight: 4,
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
