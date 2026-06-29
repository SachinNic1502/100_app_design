import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Card, Button, Input } from '../../components';
import { BarcodeScanner } from '../../components/BarcodeScanner';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width, height } = Dimensions.get('window');

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  sku: string;
  hsn: string;
  gst: number;
}

interface CartItem extends Product {
  quantity: number;
  total: number;
}

export const BillingScreen: React.FC = () => {
  const theme = useTheme();
  const [searchText, setSearchText] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'upi' | 'card'>('cash');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false);

  // Mock products data with barcodes
  const [products] = useState<Product[]>([
    { id: '1', name: 'Rice Basmati 1kg', price: 120, stock: 50, category: 'Grocery', sku: 'RICE001', hsn: '1006', gst: 5 },
    { id: '2', name: 'Wheat Atta 5kg', price: 250, stock: 30, category: 'Grocery', sku: 'WHEAT001', hsn: '1101', gst: 5 },
    { id: '3', name: 'Sugar 1kg', price: 45, stock: 100, category: 'Grocery', sku: 'SUG001', hsn: '1701', gst: 5 },
    { id: '4', name: 'Cooking Oil 1L', price: 150, stock: 25, category: 'Grocery', sku: 'OIL001', hsn: '1507', gst: 18 },
    { id: '5', name: 'Tea Powder 250g', price: 80, stock: 40, category: 'Beverage', sku: 'TEA001', hsn: '0902', gst: 12 },
  ]);

  // Mock barcode mapping
  const barcodeMap: { [key: string]: Product } = {
    '8901234567890': products[0], // Rice Basmati
    '8902345678901': products[1], // Wheat Atta
    '8903456789012': products[2], // Sugar
    '8904567890123': products[3], // Cooking Oil
    '8905678901234': products[4], // Tea Powder
  };

  const handleBarcodeScanned = (barcode: string) => {
    setShowBarcodeScanner(false);
    
    const product = barcodeMap[barcode];
    if (product) {
      if (product.stock > 0) {
        addToCart(product);
        Alert.alert(
          'Product Added',
          `${product.name} has been added to cart.`,
          [{ text: 'OK', style: 'default' }]
        );
      } else {
        Alert.alert(
          'Out of Stock',
          `${product.name} is currently out of stock.`,
          [{ text: 'OK', style: 'default' }]
        );
      }
    } else {
      Alert.alert(
        'Product Not Found',
        'No product found for this barcode.',
        [{ text: 'OK', style: 'default' }]
      );
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchText.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchText.toLowerCase())
  );

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1, total: product.price }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prevCart => prevCart.filter(item => item.id !== productId));
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity, total: quantity * item.price }
            : item
        )
      );
    }
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.total, 0);
  };

  const calculateGST = () => {
    return cart.reduce((sum, item) => {
      const itemGST = (item.total * item.gst) / (100 + item.gst);
      return sum + itemGST;
    }, 0);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const gst = calculateGST();
    const discountAmount = (subtotal * discount) / 100;
    return subtotal + gst - discountAmount;
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('Error', 'Please add items to cart');
      return;
    }
    setShowPaymentModal(true);
  };

  const handlePayment = () => {
    Alert.alert('Success', `Payment of ₹${calculateTotal().toFixed(2)} received via ${paymentMethod}`);
    setCart([]);
    setDiscount(0);
    setShowPaymentModal(false);
  };

  const ProductCard = ({ product }: { product: Product }) => (
    <TouchableOpacity
      style={[styles.productCard, { backgroundColor: theme.colors.card }]}
      onPress={() => addToCart(product)}
    >
      <View style={styles.productInfo}>
        <Text style={[styles.productName, { color: theme.colors.text }]}>
          {product.name}
        </Text>
        <Text style={[styles.productSku, { color: theme.colors.textSecondary }]}>
          {product.sku} • Stock: {product.stock}
        </Text>
        <Text style={[styles.productPrice, { color: theme.colors.primary }]}>
          ₹{product.price}
        </Text>
      </View>
      <View style={[styles.addButton, { backgroundColor: theme.colors.primary }]}>
        <Icon name="add" size={20} color="#000" />
      </View>
    </TouchableOpacity>
  );

  const CartItemComponent = ({ item }: { item: CartItem }) => (
    <View style={[styles.cartItem, { backgroundColor: theme.colors.card }]}>
      <View style={styles.cartItemInfo}>
        <Text style={[styles.cartItemName, { color: theme.colors.text }]}>
          {item.name}
        </Text>
        <Text style={[styles.cartItemPrice, { color: theme.colors.textSecondary }]}>
          ₹{item.price} × {item.quantity}
        </Text>
      </View>
      <View style={styles.cartItemActions}>
        <TouchableOpacity
          style={[styles.quantityButton, { backgroundColor: theme.colors.border }]}
          onPress={() => updateQuantity(item.id, item.quantity - 1)}
        >
          <Icon name="remove" size={16} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.quantity, { color: theme.colors.text }]}>
          {item.quantity}
        </Text>
        <TouchableOpacity
          style={[styles.quantityButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Icon name="add" size={16} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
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
                POS Billing
              </Text>
              <Text style={[styles.subtitle, { color: theme.colors.background }]}>
                Fast & Easy Billing
              </Text>
            </View>
            <TouchableOpacity style={styles.barcodeButton}>
              <Icon name="qr-code-scanner" size={24} color={theme.colors.background} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Search Bar */}
          <View style={styles.searchSection}>
            <View style={styles.searchRow}>
              <Input
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Search products or scan barcode..."
                leftIcon={<Icon name="search" size={20} color={theme.colors.textSecondary} />}
                style={styles.searchInput}
              />
              <TouchableOpacity
                style={[styles.barcodeButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => setShowBarcodeScanner(true)}
              >
                <Icon name="qr-code-scanner" size={24} color="#000" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.mainContent}>
            {/* Products List */}
            <View style={styles.productsSection}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Products
              </Text>
              <ScrollView
                style={styles.productsList}
                showsVerticalScrollIndicator={false}
              >
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ScrollView>
            </View>

            {/* Cart */}
            <View style={styles.cartSection}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                Cart ({cart.length} items)
              </Text>
              
              <ScrollView
                style={styles.cartList}
                showsVerticalScrollIndicator={false}
              >
                {cart.map(item => (
                  <CartItemComponent key={item.id} item={item} />
                ))}
              </ScrollView>

              {/* Summary */}
              <Card style={styles.summaryCard}>
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
                    Subtotal
                  </Text>
                  <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                    ₹{calculateSubtotal().toFixed(2)}
                  </Text>
                </View>
                
                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
                    GST
                  </Text>
                  <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
                    ₹{calculateGST().toFixed(2)}
                  </Text>
                </View>

                <View style={styles.summaryRow}>
                  <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
                    Discount
                  </Text>
                  <View style={styles.discountRow}>
                    <Input
                      value={discount.toString()}
                      onChangeText={(text) => setDiscount(parseFloat(text) || 0)}
                      placeholder="0"
                      keyboardType="numeric"
                      style={styles.discountInput}
                    />
                    <Text style={[styles.discountPercent, { color: theme.colors.textSecondary }]}>
                      %
                    </Text>
                  </View>
                </View>

                <View style={[styles.summaryRow, styles.totalRow]}>
                  <Text style={[styles.totalLabel, { color: theme.colors.text }]}>
                    Total
                  </Text>
                  <Text style={[styles.totalValue, { color: theme.colors.primary }]}>
                    ₹{calculateTotal().toFixed(2)}
                  </Text>
                </View>
              </Card>

              <Button
                title="Checkout"
                onPress={handleCheckout}
                loading={false}
                fullWidth
                style={styles.checkoutButton}
              />
            </View>
          </View>
        </View>

        {/* Payment Modal */}
        {showPaymentModal && (
          <View style={styles.paymentModal}>
            <View style={[styles.paymentContent, { backgroundColor: theme.colors.card }]}>
              <Text style={[styles.paymentTitle, { color: theme.colors.text }]}>
                Select Payment Method
              </Text>
              
              <View style={styles.paymentMethods}>
                {(['cash', 'upi', 'card'] as const).map(method => (
                  <TouchableOpacity
                    key={method}
                    style={[
                      styles.paymentMethod,
                      {
                        backgroundColor: paymentMethod === method ? theme.colors.primary : theme.colors.border,
                        borderColor: theme.colors.border
                      }
                    ]}
                    onPress={() => setPaymentMethod(method)}
                  >
                    <Icon
                      name={
                        method === 'cash' ? 'money' :
                        method === 'upi' ? 'phone-android' :
                        'credit-card'
                      }
                      size={24}
                      color={paymentMethod === method ? '#000' : theme.colors.text}
                    />
                    <Text style={[
                      styles.paymentMethodText,
                      { color: paymentMethod === method ? '#000' : theme.colors.text }
                    ]}>
                      {method.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.paymentActions}>
                <Button
                  title="Cancel"
                  onPress={() => setShowPaymentModal(false)}
                  variant="outline"
                  style={{ flex: 1, marginRight: 8 }}
                />
                <Button
                  title={`Pay ₹${calculateTotal().toFixed(2)}`}
                  onPress={handlePayment}
                  style={{ flex: 1 }}
                />
              </View>
            </View>
          </View>
        )}
      </View>
      
      {/* Barcode Scanner Modal */}
      <BarcodeScanner
        visible={showBarcodeScanner}
        onBarcodeScanned={handleBarcodeScanned}
        onClose={() => setShowBarcodeScanner(false)}
      />
    </KeyboardAvoidingView>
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
    alignItems: 'center',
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
  },
  barcodeButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
  productsSection: {
    flex: 1.2,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  productsList: {
    flex: 1,
  },
  productCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#27272A',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  productSku: {
    fontSize: 12,
    marginBottom: 2,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartSection: {
    flex: 1,
    marginLeft: 8,
  },
  cartList: {
    flex: 1,
    marginBottom: 16,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#27272A',
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  cartItemPrice: {
    fontSize: 12,
  },
  cartItemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 14,
    fontWeight: '500',
    marginHorizontal: 12,
  },
  summaryCard: {
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discountInput: {
    width: 60,
    height: 32,
    marginRight: 4,
  },
  discountPercent: {
    fontSize: 14,
  },
  totalRow: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#27272A',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkoutButton: {
    marginBottom: 16,
  },
  paymentModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentContent: {
    width: width * 0.9,
    padding: 24,
    borderRadius: 16,
  },
  paymentTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
  },
  paymentMethods: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  paymentMethod: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    borderWidth: 1,
  },
  paymentMethodText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
  },
  paymentActions: {
    flexDirection: 'row',
  },
});
