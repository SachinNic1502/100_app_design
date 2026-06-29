import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  maxStock: number;
  supplier: string;
  supplierContact: string;
  hsn: string;
  gst: number;
  barcode: string;
  lastUpdated: string;
  images: string[];
}

export const ProductDetailsScreen: React.FC = () => {
  const theme = useTheme();
  const [product] = useState<Product>({
    id: '1',
    name: 'Rice Basmati Premium',
    sku: 'RICE001',
    category: 'Grocery',
    description: 'Premium quality Basmati rice, aged for 12 months for perfect aroma and taste. Sourced directly from farms in Punjab.',
    price: 120,
    cost: 100,
    stock: 50,
    minStock: 20,
    maxStock: 200,
    supplier: 'ABC Traders',
    supplierContact: '+91 98765 43210',
    hsn: '1006',
    gst: 5,
    barcode: '8901234567890',
    lastUpdated: '2 hours ago',
    images: [
      'https://picsum.photos/seed/rice1/300/200',
      'https://picsum.photos/seed/rice2/300/200',
      'https://picsum.photos/seed/rice3/300/200',
    ],
  });

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isEditingPrice, setIsEditingPrice] = useState(false);
  const [newPrice, setNewPrice] = useState(product.price.toString());
  const [newStock, setNewStock] = useState(product.stock.toString());

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getStockStatus = (stock: number, minStock: number) => {
    if (stock === 0) return { status: 'out', color: theme.colors.error, label: 'Out of Stock' };
    if (stock <= minStock) return { status: 'low', color: theme.colors.warning, label: 'Low Stock' };
    return { status: 'good', color: theme.colors.success, label: 'In Stock' };
  };

  const getProfitMargin = () => {
    const profit = product.price - product.cost;
    return ((profit / product.cost) * 100).toFixed(1);
  };

  const handleUpdatePrice = () => {
    const price = parseFloat(newPrice);
    if (isNaN(price) || price <= 0) {
      Alert.alert('Error', 'Please enter a valid price');
      return;
    }
    Alert.alert(
      'Update Price',
      `Update price to ${formatCurrency(price)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Update', onPress: () => {
          setIsEditingPrice(false);
          Alert.alert('Success', 'Price updated successfully');
        }},
      ]
    );
  };

  const handleUpdateStock = () => {
    const stock = parseInt(newStock);
    if (isNaN(stock) || stock < 0) {
      Alert.alert('Error', 'Please enter a valid stock quantity');
      return;
    }
    Alert.alert(
      'Update Stock',
      `Update stock to ${stock} units?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Update', onPress: () => {
          Alert.alert('Success', 'Stock updated successfully');
        }},
      ]
    );
  };

  const handleCallSupplier = () => {
    Alert.alert('Call Supplier', `Call ${product.supplier} at ${product.supplierContact}?`);
  };

  const handleEditProduct = () => {
    Alert.alert('Edit Product', 'Open product editing form?');
  };

  const handleDeleteProduct = () => {
    Alert.alert(
      'Delete Product',
      'Are you sure you want to delete this product? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
          Alert.alert('Deleted', 'Product has been deleted');
        }},
      ]
    );
  };

  const stockStatus = getStockStatus(product.stock, product.minStock);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header with Image */}
      <View style={styles.imageSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.imageContainer}>
            <Image 
              source={{ uri: product.images[currentImageIndex] }} 
              style={styles.productImage} 
            />
            <View style={styles.imageIndicator}>
              {product.images.map((_, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.indicatorDot,
                    { backgroundColor: index === currentImageIndex ? theme.colors.primary : theme.colors.border }
                  ]}
                  onPress={() => setCurrentImageIndex(index)}
                />
              ))}
            </View>
          </View>
        </ScrollView>
        
        <LinearGradient
          colors={['transparent', theme.colors.background]}
          style={styles.imageGradient}
        />
        
        <View style={styles.imageActions}>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors.card }]}>
            <Icon name="edit" size={20} color={theme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Product Info */}
      <View style={styles.productInfoSection}>
        <View style={styles.productHeader}>
          <View style={styles.productTitleContainer}>
            <Text style={[styles.productName, { color: theme.colors.text }]}>
              {product.name}
            </Text>
            <View style={[styles.categoryBadge, { backgroundColor: theme.colors.primary + '20' }]}>
              <Text style={[styles.categoryText, { color: theme.colors.primary }]}>
                {product.category}
              </Text>
            </View>
          </View>
          
          <View style={[styles.stockBadge, { backgroundColor: stockStatus.color + '20' }]}>
            <Text style={[styles.statusText, { color: stockStatus.color }]}>
              {stockStatus.label}
            </Text>
          </View>
        </View>

        <Text style={[styles.productDescription, { color: theme.colors.textSecondary }]}>
          {product.description}
        </Text>

        {/* SKU and Barcode */}
        <View style={styles.productMeta}>
          <View style={styles.metaItem}>
            <Text style={[styles.metaLabel, { color: theme.colors.textSecondary }]}>SKU</Text>
            <Text style={[styles.metaValue, { color: theme.colors.text }]}>{product.sku}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={[styles.metaLabel, { color: theme.colors.textSecondary }]}>Barcode</Text>
            <Text style={[styles.metaValue, { color: theme.colors.text }]}>{product.barcode}</Text>
          </View>
        </View>
      </View>

      {/* Pricing Section */}
      <Card padding={20} margin={16} radius={16}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Pricing Information
        </Text>
        
        <View style={styles.pricingGrid}>
          <View style={styles.priceItem}>
            <Text style={[styles.priceLabel, { color: theme.colors.textSecondary }]}>
              Selling Price
            </Text>
            {isEditingPrice ? (
              <View style={styles.priceEditContainer}>
                <Input
                  value={newPrice}
                  onChangeText={setNewPrice}
                  keyboardType="number-pad"
                  style={styles.priceInput}
                />
                <View style={styles.priceEditActions}>
                  <Button
                    title="Save"
                    onPress={handleUpdatePrice}
                    size="sm"
                    style={{ marginRight: 8 }}
                  />
                  <Button
                    title="Cancel"
                    onPress={() => {
                      setIsEditingPrice(false);
                      setNewPrice(product.price.toString());
                    }}
                    variant="outline"
                    size="sm"
                  />
                </View>
              </View>
            ) : (
              <TouchableOpacity onPress={() => setIsEditingPrice(true)}>
                <Text style={[styles.priceValue, { color: theme.colors.primary }]}>
                  {formatCurrency(product.price)}
                </Text>
                <Text style={[styles.editHint, { color: theme.colors.textMuted }]}>
                  Tap to edit
                </Text>
              </TouchableOpacity>
            )}
          </View>
          
          <View style={styles.priceItem}>
            <Text style={[styles.priceLabel, { color: theme.colors.textSecondary }]}>
              Cost Price
            </Text>
            <Text style={[styles.costValue, { color: theme.colors.text }]}>
              {formatCurrency(product.cost)}
            </Text>
          </View>
          
          <View style={styles.priceItem}>
            <Text style={[styles.priceLabel, { color: theme.colors.textSecondary }]}>
              Profit Margin
            </Text>
            <Text style={[styles.profitValue, { color: theme.colors.success }]}>
              {getProfitMargin()}%
            </Text>
          </View>
        </View>

        {/* GST Info */}
        <View style={styles.gstInfo}>
          <Text style={[styles.gstLabel, { color: theme.colors.textSecondary }]}>
            GST Information
          </Text>
          <View style={styles.gstDetails}>
            <Text style={[styles.gstText, { color: theme.colors.text }]}>
              HSN Code: {product.hsn}
            </Text>
            <Text style={[styles.gstText, { color: theme.colors.text }]}>
              GST Rate: {product.gst}%
            </Text>
          </View>
        </View>
      </Card>

      {/* Stock Management */}
      <Card padding={20} margin={16} radius={16}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Stock Management
        </Text>
        
        <View style={styles.stockGrid}>
          <View style={styles.stockItem}>
            <Text style={[styles.stockLabel, { color: theme.colors.textSecondary }]}>
              Current Stock
            </Text>
            <Input
              value={newStock}
              onChangeText={setNewStock}
              keyboardType="number-pad"
              style={styles.stockInput}
            />
          </View>
          
          <View style={styles.stockItem}>
            <Text style={[styles.stockLabel, { color: theme.colors.textSecondary }]}>
              Min Stock Level
            </Text>
            <Text style={[styles.stockValue, { color: theme.colors.warning }]}>
              {product.minStock} units
            </Text>
          </View>
          
          <View style={styles.stockItem}>
            <Text style={[styles.stockLabel, { color: theme.colors.textSecondary }]}>
              Max Stock Level
            </Text>
            <Text style={[styles.stockValue, { color: theme.colors.info }]}>
              {product.maxStock} units
            </Text>
          </View>
        </View>

        <Button
          title="Update Stock"
          onPress={handleUpdateStock}
          fullWidth
          style={styles.updateButton}
        />
      </Card>

      {/* Supplier Information */}
      <Card padding={20} margin={16} radius={16}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Supplier Information
        </Text>
        
        <View style={styles.supplierInfo}>
          <Text style={[styles.supplierName, { color: theme.colors.text }]}>
            {product.supplier}
          </Text>
          <Text style={[styles.supplierContact, { color: theme.colors.textSecondary }]}>
            {product.supplierContact}
          </Text>
          <Text style={[styles.lastUpdated, { color: theme.colors.textMuted }]}>
            Last updated: {product.lastUpdated}
          </Text>
        </View>

        <Button
          title="Call Supplier"
          onPress={handleCallSupplier}
          icon={<Icon name="phone" size={20} color="#000" />}
          fullWidth
        />
      </Card>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <Button
          title="Edit Product"
          onPress={handleEditProduct}
          icon={<Icon name="edit" size={20} color="#000" />}
          style={{ flex: 1, marginRight: 8 }}
        />
        <Button
          title="Delete Product"
          onPress={handleDeleteProduct}
          variant="outline"
          icon={<Icon name="delete" size={20} color={theme.colors.error} />}
          style={{ flex: 1 }}
        />
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageSection: {
    height: 300,
    position: 'relative',
  },
  imageContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageIndicator: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  imageActions: {
    position: 'absolute',
    top: 60,
    right: 16,
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productInfoSection: {
    padding: 16,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productTitleContainer: {
    flex: 1,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
  },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  productDescription: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  productMeta: {
    flexDirection: 'row',
    gap: 24,
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  pricingGrid: {
    gap: 16,
  },
  priceItem: {
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  editHint: {
    fontSize: 12,
    marginTop: 2,
  },
  priceEditContainer: {
    gap: 8,
  },
  priceInput: {
    marginBottom: 8,
  },
  priceEditActions: {
    flexDirection: 'row',
  },
  costValue: {
    fontSize: 18,
    fontWeight: '500',
  },
  profitValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  gstInfo: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#27272A',
  },
  gstLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  gstDetails: {
    gap: 4,
  },
  gstText: {
    fontSize: 14,
  },
  stockGrid: {
    gap: 16,
  },
  stockItem: {
    marginBottom: 8,
  },
  stockLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  stockValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  stockInput: {
    marginBottom: 8,
  },
  updateButton: {
    marginTop: 8,
  },
  supplierInfo: {
    marginBottom: 16,
  },
  supplierName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  supplierContact: {
    fontSize: 16,
    marginBottom: 4,
  },
  lastUpdated: {
    fontSize: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 8,
  },
});
