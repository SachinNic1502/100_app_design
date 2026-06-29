import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { colors, spacing, fontSize, dimensions, layout } from '../constants/theme';
import { icons } from '../constants/icons';
import useCryptoStore from '../store/cryptoStore';

const CryptoListScreen = ({ navigation }: any) => {
  const { cryptocurrencies } = useCryptoStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'marketCap' | 'price' | 'change'>('marketCap');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatLargeNumber = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`;
    return `$${value.toFixed(2)}`;
  };

  const getFilteredCryptos = () => {
    let filtered = cryptocurrencies.filter(crypto =>
      crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'marketCap':
          return b.marketCap - a.marketCap;
        case 'price':
          return b.currentPrice - a.currentPrice;
        case 'change':
          return b.priceChangePercentage24h - a.priceChangePercentage24h;
        default:
          return 0;
      }
    });

    return filtered;
  };

  const formatPercentage = (value: number) => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.header}>
          <Animated.View style={[styles.headerContent, { opacity: fadeAnim }]}>
            <Text style={styles.headerTitle}>Cryptocurrencies</Text>
            <Text style={styles.headerSubtitle}>Browse and track crypto prices</Text>
          </Animated.View>
        </LinearGradient>

        <Animated.View style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search cryptocurrencies..."
              placeholderTextColor={colors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <Text style={styles.searchIcon}>{icons.search}</Text>
          </View>

          {/* Sort Options */}
          <View style={styles.sortOptions}>
            <TouchableOpacity
              style={[styles.sortButton, sortBy === 'marketCap' && styles.sortButtonActive]}
              onPress={() => setSortBy('marketCap')}
            >
              <Text style={[styles.sortButtonText, sortBy === 'marketCap' && styles.sortButtonTextActive]}>
                Market Cap
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.sortButton, sortBy === 'price' && styles.sortButtonActive]}
              onPress={() => setSortBy('price')}
            >
              <Text style={[styles.sortButtonText, sortBy === 'price' && styles.sortButtonTextActive]}>
                Price
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.sortButton, sortBy === 'change' && styles.sortButtonActive]}
              onPress={() => setSortBy('change')}
            >
              <Text style={[styles.sortButtonText, sortBy === 'change' && styles.sortButtonTextActive]}>
                24h Change
              </Text>
            </TouchableOpacity>
          </View>

          {/* Crypto List */}
          <View style={styles.section}>
            {getFilteredCryptos().map((crypto) => (
              <TouchableOpacity key={crypto.id} style={styles.cryptoItem}>
                <View style={[styles.cryptoIcon, { backgroundColor: crypto.color + '20' }]}>
                  <Text style={styles.cryptoIconText}>{crypto.icon}</Text>
                </View>
                <View style={styles.cryptoInfo}>
                  <Text style={styles.cryptoName}>{crypto.name}</Text>
                  <Text style={styles.cryptoSymbol}>{crypto.symbol}</Text>
                  <Text style={styles.cryptoMarketCap}>{formatLargeNumber(crypto.marketCap)}</Text>
                </View>
                <View style={styles.cryptoPrice}>
                  <Text style={styles.cryptoPriceValue}>{formatCurrency(crypto.currentPrice)}</Text>
                  <Text style={[
                    styles.cryptoChange,
                    crypto.priceChangePercentage24h >= 0 ? styles.profitValue : styles.lossValue
                  ]}>
                    {formatPercentage(crypto.priceChangePercentage24h)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: dimensions.borderRadiusLarge,
    borderBottomRightRadius: dimensions.borderRadiusLarge,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  headerTitle: {
    fontSize: fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: fontSize.base,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: spacing.lg,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    ...layout.shadowLight,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
  },
  searchIcon: {
    fontSize: 20,
    color: colors.textSecondary,
  },
  sortOptions: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  sortButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    backgroundColor: colors.card,
    marginHorizontal: spacing.xs,
    borderRadius: dimensions.borderRadiusSmall,
  },
  sortButtonActive: {
    backgroundColor: colors.primary,
  },
  sortButtonText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  sortButtonTextActive: {
    color: colors.textPrimary,
  },
  section: {
    marginBottom: spacing.lg,
  },
  cryptoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: dimensions.borderRadius,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...layout.shadowLight,
  },
  cryptoIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  cryptoIconText: {
    fontSize: 24,
  },
  cryptoInfo: {
    flex: 1,
  },
  cryptoName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  cryptoSymbol: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  cryptoMarketCap: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  cryptoPrice: {
    alignItems: 'flex-end',
  },
  cryptoPriceValue: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  cryptoChange: {
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  profitValue: {
    color: colors.cryptoGreen,
  },
  lossValue: {
    color: colors.cryptoRed,
  },
});

export default CryptoListScreen;
