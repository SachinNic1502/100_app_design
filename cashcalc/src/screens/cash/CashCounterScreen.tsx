import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { Button, Card, Input } from '../../components';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface CashDenomination {
  value: number;
  count: number;
  total: number;
}

interface CashBundle {
  name: string;
  count: number;
  value: number;
  total: number;
}

export const CashCounterScreen: React.FC = () => {
  const theme = useTheme();

  const [denominations, setDenominations] = useState<CashDenomination[]>([
    { value: 2000, count: 0, total: 0 },
    { value: 500, count: 0, total: 0 },
    { value: 200, count: 0, total: 0 },
    { value: 100, count: 0, total: 0 },
    { value: 50, count: 0, total: 0 },
    { value: 20, count: 0, total: 0 },
    { value: 10, count: 0, total: 0 },
    { value: 5, count: 0, total: 0 },
    { value: 2, count: 0, total: 0 },
    { value: 1, count: 0, total: 0 },
  ]);

  const [coins, setCoins] = useState<CashDenomination[]>([
    { value: 10, count: 0, total: 0 },
    { value: 5, count: 0, total: 0 },
    { value: 2, count: 0, total: 0 },
    { value: 1, count: 0, total: 0 },
  ]);

  const [bundles, setBundles] = useState<CashBundle[]>([
    { name: '2000 Bundle', count: 0, value: 2000, total: 0 },
    { name: '500 Bundle', count: 0, value: 500, total: 0 },
    { name: '200 Bundle', count: 0, value: 200, total: 0 },
  ]);

  const [openingBalance, setOpeningBalance] = useState('0');
  const [cashInHand, setCashInHand] = useState('0');
  const [expenses, setExpenses] = useState('0');

  const calculateTotal = (items: CashDenomination[]) => {
    return items.reduce((sum, item) => sum + item.total, 0);
  };

  const updateDenomination = (index: number, count: string) => {
    const newDenominations = [...denominations];
    const countNum = parseInt(count) || 0;
    newDenominations[index] = {
      ...newDenominations[index],
      count: countNum,
      total: countNum * newDenominations[index].value,
    };
    setDenominations(newDenominations);
  };

  const updateCoin = (index: number, count: string) => {
    const newCoins = [...coins];
    const countNum = parseInt(count) || 0;
    newCoins[index] = {
      ...newCoins[index],
      count: countNum,
      total: countNum * newCoins[index].value,
    };
    setCoins(newCoins);
  };

  const updateBundle = (index: number, count: string) => {
    const newBundles = [...bundles];
    const countNum = parseInt(count) || 0;
    newBundles[index] = {
      ...newBundles[index],
      count: countNum,
      total: countNum * newBundles[index].value,
    };
    setBundles(newBundles);
  };

  const totalNotes = calculateTotal(denominations);
  const totalCoins = calculateTotal(coins);
  const totalBundles = calculateTotal(bundles.map(b => ({ ...b, total: b.count * b.value })));
  const grandTotal = totalNotes + totalCoins + totalBundles;

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const handleSave = () => {
    Alert.alert(
      'Save Cash Count',
      `Total cash counted: ${formatCurrency(grandTotal)}. Do you want to save this count?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Save', onPress: () => console.log('Saving cash count...') },
      ]
    );
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Counter',
      'Are you sure you want to reset all counts?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            setDenominations(denominations.map(d => ({ ...d, count: 0, total: 0 })));
            setCoins(coins.map(c => ({ ...c, count: 0, total: 0 })));
            setBundles(bundles.map(b => ({ ...b, count: 0, total: 0 })));
          }
        },
      ]
    );
  };

  const DenominationCard = ({ 
    item, 
    index, 
    onUpdate 
  }: { 
    item: CashDenomination; 
    index: number; 
    onUpdate: (index: number, value: string) => void;
  }) => (
    <Card padding={16} margin={8} radius={12}>
      <View style={styles.denominationHeader}>
        <Text style={[styles.denominationValue, { color: theme.colors.text }]}>
          ₹{item.value}
        </Text>
        <Text style={[styles.denominationLabel, { color: theme.colors.textSecondary }]}>
          {item.value >= 100 ? 'Notes' : 'Coins'}
        </Text>
      </View>
      <Input
        value={item.count.toString()}
        onChangeText={(text) => onUpdate(index, text)}
        keyboardType="number-pad"
        placeholder="0"
        style={styles.denominationInput}
      />
      <View style={styles.denominationTotal}>
        <Text style={[styles.totalLabel, { color: theme.colors.textSecondary }]}>
          Total:
        </Text>
        <Text style={[styles.totalValue, { color: theme.colors.primary }]}>
          {formatCurrency(item.total)}
        </Text>
      </View>
    </Card>
  );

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
            <Text style={[styles.headerTitle, { color: theme.colors.background }]}>
              Cash Counter
            </Text>
            <Text style={[styles.headerSubtitle, { color: theme.colors.background }]}>
              Count and manage your cash
            </Text>
          </View>
          <View style={styles.headerActions}>
            <Button
              title={<Icon name="refresh" size={20} color={theme.colors.background} />}
              onPress={handleReset}
              variant="ghost"
              size="sm"
            />
          </View>
        </View>
      </LinearGradient>

      {/* Opening Balance Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Opening Balance
        </Text>
        <Card padding={20} margin={8} radius={16}>
          <Input
            label="Opening Balance"
            value={openingBalance}
            onChangeText={setOpeningBalance}
            keyboardType="number-pad"
            leftIcon={<Icon name="account-balance-wallet" size={20} color={theme.colors.textSecondary} />}
          />
        </Card>
      </View>

      {/* Notes Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Notes
        </Text>
        <View style={styles.denominationsGrid}>
          {denominations.slice(0, 6).map((denomination, index) => (
            <View key={denomination.value} style={styles.denominationItem}>
              <DenominationCard
                item={denomination}
                index={index}
                onUpdate={updateDenomination}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Small Notes Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Small Notes
        </Text>
        <View style={styles.denominationsGrid}>
          {denominations.slice(6).map((denomination, index) => (
            <View key={denomination.value} style={styles.denominationItem}>
              <DenominationCard
                item={denomination}
                index={index + 6}
                onUpdate={updateDenomination}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Coins Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Coins
        </Text>
        <View style={styles.coinsGrid}>
          {coins.map((coin, index) => (
            <View key={coin.value} style={styles.coinItem}>
              <Card padding={12} margin={4} radius={8}>
                <Text style={[styles.coinValue, { color: theme.colors.text }]}>
                  ₹{coin.value}
                </Text>
                <Input
                  value={coin.count.toString()}
                  onChangeText={(text) => updateCoin(index, text)}
                  keyboardType="number-pad"
                  placeholder="0"
                  style={styles.coinInput}
                />
                <Text style={[styles.coinTotal, { color: theme.colors.primary }]}>
                  {formatCurrency(coin.total)}
                </Text>
              </Card>
            </View>
          ))}
        </View>
      </View>

      {/* Bundles Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Cash Bundles
        </Text>
        <View style={styles.bundlesGrid}>
          {bundles.map((bundle, index) => (
            <View key={bundle.name} style={styles.bundleItem}>
              <Card padding={16} margin={4} radius={12}>
                <Text style={[styles.bundleName, { color: theme.colors.text }]}>
                  {bundle.name}
                </Text>
                <Input
                  value={bundle.count.toString()}
                  onChangeText={(text) => updateBundle(index, text)}
                  keyboardType="number-pad"
                  placeholder="0"
                  style={styles.bundleInput}
                />
                <Text style={[styles.bundleTotal, { color: theme.colors.primary }]}>
                  {formatCurrency(bundle.total)}
                </Text>
              </Card>
            </View>
          ))}
        </View>
      </View>

      {/* Summary Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Cash Summary
        </Text>
        <Card padding={20} margin={8} radius={16}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
              Opening Balance
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.text }]}>
              {formatCurrency(parseFloat(openingBalance) || 0)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
              Notes Total
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.success }]}>
              +{formatCurrency(totalNotes)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
              Coins Total
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.success }]}>
              +{formatCurrency(totalCoins)}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.textSecondary }]}>
              Bundles Total
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.success }]}>
              +{formatCurrency(totalBundles)}
            </Text>
          </View>
          
          <View style={[styles.summaryDivider, { backgroundColor: theme.colors.border }]} />
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.text }]}>
              Grand Total
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.primary, fontWeight: 'bold' }]}>
              {formatCurrency(grandTotal)}
            </Text>
          </View>
        </Card>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <Button
          title="Save Cash Count"
          onPress={handleSave}
          fullWidth
          style={styles.saveButton}
        />
        <Button
          title="Export Report"
          onPress={() => console.log('Exporting cash report...')}
          variant="outline"
          fullWidth
          style={styles.exportButton}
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
  headerActions: {
    flexDirection: 'row',
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  denominationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  denominationItem: {
    width: '50%',
    marginBottom: 16,
  },
  denominationCard: {
    minHeight: 120,
  },
  denominationHeader: {
    alignItems: 'center',
    marginBottom: 12,
  },
  denominationValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  denominationLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  denominationInput: {
    marginBottom: 8,
  },
  denominationTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  coinsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  coinItem: {
    width: '50%',
    marginBottom: 12,
  },
  coinValue: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  coinInput: {
    marginBottom: 4,
  },
  coinTotal: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  bundlesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  bundleItem: {
    width: '33.33%',
    marginBottom: 12,
  },
  bundleName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  bundleInput: {
    marginBottom: 8,
  },
  bundleTotal: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 16,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  summaryDivider: {
    height: 1,
    marginVertical: 8,
  },
  actionButtons: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  saveButton: {
    marginBottom: 12,
  },
  exportButton: {
    marginBottom: 12,
  },
});
