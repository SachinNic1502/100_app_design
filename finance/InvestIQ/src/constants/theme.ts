// InvestIQ Theme Constants
// Education-focused color palette with learning/growth aesthetic

export const colors = {
  // Primary colors
  primary: '#4F46E5', // Indigo - Learning, Knowledge
  primaryDark: '#4338CA', // Darker Indigo
  primaryLight: '#818CF8', // Lighter Indigo
  
  // Education-specific colors
  learning: '#10B981', // Green - Growth, Progress
  knowledge: '#3B82F6', // Blue - Wisdom, Information
  wisdom: '#F59E0B', // Gold - Achievement, Excellence
  creativity: '#EC4899', // Pink - Innovation, Ideas
  
  // Background colors
  background: '#F8FAFC', // Light gray
  card: '#FFFFFF', // White
  cardDark: '#F1F5F9', // Light gray
  
  // Text colors
  textPrimary: '#1E293B', // Dark slate
  textSecondary: '#64748B', // Gray
  textTertiary: '#94A3B8', // Lighter gray
  
  // Accent colors
  accent: '#6366F1', // Purple accent
  accentLight: '#A78BFA',
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Border colors
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  
  // Gradient colors
  gradientStart: '#4F46E5',
  gradientEnd: '#6366F1',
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
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  shadowLight: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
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
