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
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  description: string;
  paymentMethod: 'cash' | 'upi' | 'card' | 'bank';
  receipt?: string;
  tags: string[];
}

interface ExpenseCategory {
  name: string;
  icon: string;
  color: string;
  budget: number;
  spent: number;
}

export const ExpenseScreen: React.FC = () => {
  const theme = useTheme();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: '1',
      title: 'Office Rent',
      category: 'Rent',
      amount: 15000,
      date: '2024-01-01',
      description: 'Monthly office rent payment',
      paymentMethod: 'bank',
      tags: ['fixed', 'monthly'],
    },
    {
      id: '2',
      title: 'Electricity Bill',
      category: 'Utilities',
      amount: 2500,
      date: '2024-01-05',
      description: 'Monthly electricity bill',
      paymentMethod: 'upi',
      tags: ['utilities', 'monthly'],
    },
    {
      id: '3',
      title: 'Stationery Purchase',
      category: 'Office Supplies',
      amount: 850,
      date: '2024-01-08',
      description: 'Pens, papers, and other office supplies',
      paymentMethod: 'cash',
      tags: ['supplies'],
    },
    {
      id: '4',
      title: 'Internet Bill',
      category: 'Utilities',
      amount: 1200,
      date: '2024-01-10',
      description: 'Monthly internet connection',
      paymentMethod: 'card',
      tags: ['utilities', 'monthly'],
    },
    {
      id: '5',
      title: 'Staff Tea & Snacks',
      category: 'Food',
      amount: 450,
      date: '2024-01-12',
      description: 'Monthly refreshments for staff',
      paymentMethod: 'cash',
      tags: ['staff', 'food'],
    },
    {
      id: '6',
      title: 'Marketing Materials',
      category: 'Marketing',
      amount: 3200,
      date: '2024-01-15',
      description: 'Pamphlets and banners for promotion',
      paymentMethod: 'upi',
      tags: ['marketing'],
    },
  ]);

  const categories: ExpenseCategory[] = [
    { name: 'all', icon: 'category', color: theme.colors.primary, budget: 0, spent: 0 },
    { name: 'Rent', icon: 'home', color: theme.colors.error, budget: 15000, spent: 15000 },
    { name: 'Utilities', icon: 'bolt', color: theme.colors.warning, budget: 5000, spent: 3700 },
    { name: 'Office Supplies', icon: 'inventory', color: theme.colors.info, budget: 2000, spent: 850 },
    { name: 'Food', icon: 'restaurant', color: theme.colors.success, budget: 1000, spent: 450 },
    { name: 'Marketing', icon: 'campaign', color: theme.colors.primary, budget: 5000, spent: 3200 },
    { name: 'Transport', icon: 'directions-car', color: theme.colors.textSecondary, budget: 2000, spent: 0 },
    { name: 'Other', icon: 'more-horiz', color: theme.colors.textMuted, budget: 1000, spent: 0 },
  ];

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.title.toLowerCase().includes(searchText.toLowerCase()) ||
                         expense.description.toLowerCase().includes(searchText.toLowerCase()) ||
                         expense.tags.some(tag => tag.toLowerCase().includes(searchText.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || expense.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const currentMonthExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'cash': return 'money';
      case 'upi': return 'phone-android';
      case 'card': return 'credit-card';
      case 'bank': return 'account-balance';
      default: return 'help';
    }
  };

  const getCategoryInfo = (categoryName: string) => {
    return categories.find(cat => cat.name === categoryName) || categories[0];
  };

  const handleExpensePress = (expense: Expense) => {
    const categoryInfo = getCategoryInfo(expense.category);
    Alert.alert(
      expense.title,
      `Amount: ${formatCurrency(expense.amount)}\nCategory: ${expense.category}\nPayment: ${expense.paymentMethod}\nDate: ${expense.date}\n\n${expense.description}`,
      [
        { text: 'Edit', onPress: () => console.log('Edit expense:', expense.id) },
        { text: 'Delete', style: 'destructive', onPress: () => console.log('Delete expense:', expense.id) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleAddExpense = () => {
    Alert.alert('Add Expense', 'Expense form would open here');
  };

  const ExpenseCard = ({ expense }: { expense: Expense }) => {
    const categoryInfo = getCategoryInfo(expense.category);

    return (
      <Card
        padding={16}
        margin={8}
        radius={12}
        onPress={() => handleExpensePress(expense)}
        style={styles.expenseCard}
      >
        <View style={styles.expenseHeader}>
          <View style={styles.expenseInfo}>
            <Text style={[styles.expenseTitle, { color: theme.colors.text }]}>
              {expense.title}
            </Text>
            <Text style={[styles.expenseDescription, { color: theme.colors.textSecondary }]}>
              {expense.description}
            </Text>
            <View style={styles.expenseMeta}>
              <View style={[styles.categoryBadge, { backgroundColor: categoryInfo.color + '20' }]}>
                <Icon name={categoryInfo.icon} size={12} color={categoryInfo.color} />
                <Text style={[styles.categoryText, { color: categoryInfo.color }]}>
                  {expense.category}
                </Text>
              </View>
              <Text style={[styles.expenseDate, { color: theme.colors.textMuted }]}>
                {expense.date}
              </Text>
            </View>
          </View>
          <View style={styles.expenseAmount}>
            <Text style={[styles.amountText, { color: theme.colors.error }]}>
              -{formatCurrency(expense.amount)}
            </Text>
            <View style={styles.paymentMethod}>
              <Icon 
                name={getPaymentIcon(expense.paymentMethod)} 
                size={16} 
                color={theme.colors.textSecondary} 
              />
            </View>
          </View>
        </View>

        {expense.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {expense.tags.map((tag, index) => (
              <View key={index} style={[styles.tag, { backgroundColor: theme.colors.border }]}>
                <Text style={[styles.tagText, { color: theme.colors.textSecondary }]}>
                  {tag}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Card>
    );
  };

  const CategoryCard = ({ category }: { category: ExpenseCategory }) => {
    const isSelected = selectedCategory === category.name;
    const percentage = category.budget > 0 ? (category.spent / category.budget) * 100 : 0;
    const isOverBudget = percentage > 100;

    if (category.name === 'all') {
      return (
        <TouchableOpacity
          style={[
            styles.categoryCard,
            {
              backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
              borderColor: isSelected ? theme.colors.primary : theme.colors.border,
            }
          ]}
          onPress={() => setSelectedCategory(category.name)}
        >
          <Icon name="category" size={24} color={isSelected ? '#000' : theme.colors.text} />
          <Text style={[styles.categoryName, { color: isSelected ? '#000' : theme.colors.text }]}>
            All
          </Text>
          <Text style={[styles.categoryAmount, { color: isSelected ? '#000' : theme.colors.textSecondary }]}>
            {formatCurrency(totalExpenses)}
          </Text>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        style={[
          styles.categoryCard,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          }
        ]}
        onPress={() => setSelectedCategory(category.name)}
      >
        <Icon name={category.icon} size={24} color={isSelected ? '#000' : category.color} />
        <Text style={[styles.categoryName, { color: isSelected ? '#000' : theme.colors.text }]}>
          {category.name}
        </Text>
        <Text style={[styles.categoryAmount, { color: isSelected ? '#000' : theme.colors.textSecondary }]}>
          {formatCurrency(category.spent)}
        </Text>
        {category.budget > 0 && (
          <View style={styles.budgetBar}>
            <View 
              style={[
                styles.budgetFill, 
                { 
                  width: `${Math.min(percentage, 100)}%`,
                  backgroundColor: isOverBudget ? theme.colors.error : category.color 
                }
              ]} 
            />
          </View>
        )}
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
              Expenses
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.background }]}>
              Total: {formatCurrency(totalExpenses)} • This month: {formatCurrency(currentMonthExpenses)}
            </Text>
          </View>
          <Button
            title={<Icon name="add" size={20} color={theme.colors.background} />}
            onPress={handleAddExpense}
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
          placeholder="Search expenses..."
          leftIcon={<Icon name="search" size={20} color={theme.colors.textSecondary} />}
          style={styles.searchInput}
        />
      </View>

      {/* Categories */}
      <View style={styles.categoriesSection}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Categories
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categoriesList}>
            {categories.map(category => (
              <CategoryCard key={category.name} category={category} />
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Expenses List */}
      <FlatList
        data={filteredExpenses}
        renderItem={({ item }) => <ExpenseCard expense={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Icon name="receipt-long" size={48} color={theme.colors.textMuted} />
            <Text style={[styles.emptyText, { color: theme.colors.textMuted }]}>
              No expenses found
            </Text>
            <Text style={[styles.emptySubtext, { color: theme.colors.textMuted }]}>
              {searchText ? 'Try a different search term' : 'Add your first expense to get started'}
            </Text>
          </View>
        )}
      />

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={handleAddExpense}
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
  categoriesSection: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  categoriesList: {
    flexDirection: 'row',
    gap: 12,
  },
  categoryCard: {
    width: 100,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
    textAlign: 'center',
  },
  categoryAmount: {
    fontSize: 12,
    marginTop: 2,
    textAlign: 'center',
  },
  budgetBar: {
    width: '100%',
    height: 3,
    backgroundColor: '#27272A',
    borderRadius: 2,
    marginTop: 4,
    overflow: 'hidden',
  },
  budgetFill: {
    height: '100%',
    borderRadius: 2,
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingBottom: 80,
  },
  expenseCard: {
    minHeight: 100,
  },
  expenseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  expenseInfo: {
    flex: 1,
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  expenseDescription: {
    fontSize: 14,
    marginBottom: 6,
  },
  expenseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 2,
  },
  expenseDate: {
    fontSize: 12,
  },
  expenseAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  paymentMethod: {
    padding: 4,
    borderRadius: 4,
    backgroundColor: '#27272A',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 8,
  },
  tag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 12,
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
