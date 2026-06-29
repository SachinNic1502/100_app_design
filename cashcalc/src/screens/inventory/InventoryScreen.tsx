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
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  ProductDetails: { productId: string };
};

type NavigationProp = StackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');

interface Product {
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
  image?: string;
}

export const InventoryScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Rice Basmati 1kg',
      sku: 'RICE001',
      category: 'Grocery',
      price: 120,
      cost: 100,
      stock: 50,
      minStock: 20,
      supplier: 'ABC Traders',
      lastUpdated: '2 hours ago',
    },
    {
      id: '2',
      name: 'Wheat Atta 5kg',
      sku: 'WHEAT001',
      category: 'Grocery',
      price: 250,
      cost: 220,
      stock: 15,
      minStock: 25,
      supplier: 'XYZ Foods',
      lastUpdated: '1 day ago',
    },
    {
      id: '3',
      name: 'Sugar 1kg',
      sku: 'SUG001',
      category: 'Grocery',
      price: 45,
      cost: 40,
      stock: 100,
      minStock: 50,
      supplier: 'Sweet Suppliers',
      lastUpdated: '3 hours ago',
    },
    {
      id: '4',
      name: 'Cooking Oil 1L',
      sku: 'OIL001',
      category: 'Grocery',
      price: 150,
      cost: 130,
      stock: 8,
      minStock: 15,
      supplier: 'Oil Mills',
      lastUpdated: '5 hours ago',
    },
    {
      id: '5',
      name: 'Tea Powder 250g',
      sku: 'TEA001',
      category: 'Beverage',
      price: 80,
      cost: 65,
      stock: 40,
      minStock: 20,
      supplier: 'Tea Gardens',
      lastUpdated: '1 day ago',
    },
    {
      id: '6',
      name: 'Biscuits Packet',
      sku: 'BIS001',
      category: 'Snacks',
      price: 25,
      cost: 20,
      stock: 5,
      minStock: 30,
      supplier: 'Bakery Fresh',
      lastUpdated: '2 days ago',
    },
  ]);

  const categories = ['all', 'Grocery', 'Beverage', 'Snacks', 'Dairy', 'Personal Care'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockProducts = products.filter(product => product.stock <= product.minStock);

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock === 0) return { status: 'out', color: theme.colors.error, label: 'Out of Stock' };
    if (stock <= minStock) return { status: 'low', color: theme.colors.warning, label: 'Low Stock' };
    return { status: 'good', color: theme.colors.success, label: 'In Stock' };
  };

  const handleProductPress = (product: Product) => {
    navigation.navigate('ProductDetails', { productId: product.id });
  };

  const handleAddProduct = () => {
    console.log('Add new product');
  };

  const ProductCard = ({ product }: { product: Product }) => {
    const stockStatus = getStockStatus(product.stock, product.minStock);
    const profit = product.price - product.cost;
    const profitMargin = ((profit / product.cost) * 100).toFixed(1);

    return (
      <Card
        padding={16}
        margin={8}
        radius={12}
        onPress={() => handleProductPress(product)}
        style={styles.productCard}
      >
        <View style={styles.productHeader}>
          <View style={styles.productInfo}>
            <Text style={[styles.productName, { color: theme.colors.text }]}>
              {product.name}
            </Text>
            <Text style={[styles.productSku, { color: theme.colors.textSecondary }]}>
              {product.sku}
            </Text>
            <View style={styles.categoryContainer}>
              <Text style={[styles.categoryText, { color: theme.colors.textMuted }]}>
                {product.category}
              </Text>
            </View>
          </View>
          <View style={styles.stockContainer}>
            <View style={[styles.stockBadge, { backgroundColor: stockStatus.color + '20' }]}>
              <Text style={[styles.stockText, { color: stockStatus.color }]}>
                {stockStatus.label}
              </Text>
            </View>
            <Text style={[styles.stockCount, { color: theme.colors.text }]}>
              {product.stock} units
            </Text>
          </View>
        </View>

        <View style={styles.productDetails}>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: theme.colors.textSecondary }]}>
              Price
            </Text>
            <Text style={[styles.priceValue, { color: theme.colors.text }]}>
              {formatCurrency(product.price)}
            </Text>
          </View>
          
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: theme.colors.textSecondary }]}>
              Cost
            </Text>
            <Text style={[styles.costValue, { color: theme.colors.textSecondary }]}>
              {formatCurrency(product.cost)}
            </Text>
          </View>
          
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: theme.colors.textSecondary }]}>
              Profit
            </Text>
            <Text style={[
              styles.profitValue,
              { color: profit > 0 ? theme.colors.success : theme.colors.error }
            ]}>
              {formatCurrency(profit)} ({profitMargin}%)
            </Text>
          </View>
        </View>

        <View style={styles.productFooter}>
          <Text style={[styles.supplierText, { color: theme.colors.textMuted }]}>
            {product.supplier}
          </Text>
          <Text style={[styles.updatedText, { color: theme.colors.textMuted }]}>
            {product.lastUpdated}
          </Text>
        </View>
      </Card>
    );
  };

  const CategoryChip = ({ category }: { category: string }) => {
    const isSelected = selectedCategory === category;
    const count = category === 'all' 
      ? products.length 
      : products.filter(p => p.category === category).length;

    return (
      <TouchableOpacity
        style={[
          styles.categoryChip,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          }
        ]}
        onPress={() => setSelectedCategory(category)}
      >
        <Text style={[
          styles.categoryChipText,
          { color: isSelected ? '#000' : theme.colors.text }
        ]}>
          {category} ({count})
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
              Inventory
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.background }]}>
              {products.length} products • {lowStockProducts.length} low stock
            </Text>
          </View>
          <Button
            title={<Icon name="add" size={20} color={theme.colors.background} />}
            onPress={handleAddProduct}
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
          placeholder="Search products by name or SKU..."
          leftIcon={<Icon name="search" size={20} color={theme.colors.textSecondary} />}
          style={styles.searchInput}
        />
        
        {/* Low Stock Alert */}
        {lowStockProducts.length > 0 && (
          <Card style={[styles.alertCard, { backgroundColor: theme.colors.warning + '10' }] as unknown as ViewStyle}>
            <View style={styles.alertContent}>
              <Icon name="warning" size={20} color={theme.colors.warning} />
              <Text style={[styles.alertText, { color: theme.colors.warning }]}>
                {lowStockProducts.length} products running low on stock
              </Text>
            </View>
          </Card>
        )}
      </View>

      {/* Category Filter */}
      <View style={styles.categorySection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categoryList}>
            {categories.map(category => (
              <CategoryChip key={category} category={category} />
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Products List */}
      <FlatList
        data={filteredProducts}
        renderItem={({ item }) => <ProductCard product={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Icon name="inventory" size={48} color={theme.colors.textMuted} />
            <Text style={[styles.emptyText, { color: theme.colors.textMuted }]}>
              No products found
            </Text>
            <Text style={[styles.emptySubtext, { color: theme.colors.textMuted }]}>
              {searchText ? 'Try a different search term' : 'Add your first product to get started'}
            </Text>
          </View>
        )}
      />

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={handleAddProduct}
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
  alertCard: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F59E0B',
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  alertText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
    flex: 1,
  },
  categorySection: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  categoryList: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: 8,
    paddingBottom: 80,
  },
  productCard: {
    minHeight: 140,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  productSku: {
    fontSize: 12,
    marginBottom: 4,
  },
  categoryContainer: {
    flexDirection: 'row',
  },
  categoryText: {
    fontSize: 12,
    backgroundColor: '#27272A',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  stockContainer: {
    alignItems: 'flex-end',
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 4,
  },
  stockText: {
    fontSize: 12,
    fontWeight: '500',
  },
  stockCount: {
    fontSize: 14,
    fontWeight: '600',
  },
  productDetails: {
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  priceLabel: {
    fontSize: 14,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  costValue: {
    fontSize: 14,
  },
  profitValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#27272A',
  },
  supplierText: {
    fontSize: 12,
  },
  updatedText: {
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
