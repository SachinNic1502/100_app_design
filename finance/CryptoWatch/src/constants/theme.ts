// CryptoWatch Theme Constants
// Crypto-focused color palette with dark theme aesthetic

export const colors = {
  // Primary colors
  primary: '#6366F1', // Indigo
  primaryDark: '#4F46E5', // Darker Indigo
  primaryLight: '#818CF8', // Lighter Indigo
  
  // Crypto-specific colors
  bitcoin: '#F7931A', // Bitcoin Orange
  ethereum: '#627EEA', // Ethereum Blue
  cryptoGreen: '#10B981', // Green for positive changes
  cryptoRed: '#EF4444', // Red for negative changes
  cryptoGold: '#F59E0B', // Gold for premium features
  
  // Background colors
  background: '#0F172A', // Dark slate
  card: '#1E293B', // Lighter slate for cards
  cardDark: '#334155', // Even lighter slate
  
  // Text colors
  textPrimary: '#F8FAFC', // White/light text
  textSecondary: '#94A3B8', // Gray text
  textTertiary: '#64748B', // Darker gray text
  
  // Accent colors
  accent: '#8B5CF6', // Purple accent
  accentLight: '#A78BFA',
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Border colors
  border: '#334155',
  borderLight: '#475569',
  
  // Gradient colors
  gradientStart: '#6366F1',
  gradientEnd: '#8B5CF6',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const fontSize = {
  xs: 10,
  sm: 12,
  base: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  xxxl: 32,
  xxxxl: 40,
};

export const dimensions = {
  borderRadius: 12,
  borderRadiusLarge: 20,
  borderRadiusSmall: 8,
  iconSize: 24,
  iconSizeLarge: 32,
};

export const layout = {
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  shadowLight: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.00,
    elevation: 3,
  },
};

export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    bold: '700' as const,
  },
};
