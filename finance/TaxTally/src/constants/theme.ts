export const colors = {
  // Modern gradient colors - Deep Blue to Indigo
  primary: '#6366F1',
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',
  primaryGradient: ['#6366F1', '#818CF8', '#A5B4FC'] as const,
  
  // Secondary colors - Modern Emerald with gradient
  secondary: '#10B981',
  secondaryLight: '#34D399',
  secondaryDark: '#059669',
  secondaryGradient: ['#10B981', '#34D399', '#6EE7B7'] as const,
  
  // Accent colors - Modern Amber with gradient
  accent: '#F59E0B',
  accentLight: '#FBBF24',
  accentDark: '#D97706',
  accentGradient: ['#F59E0B', '#FBBF24', '#FCD34D'] as const,
  
  // Modern background colors
  background: '#F8FAFC',
  backgroundSecondary: '#F1F5F9',
  card: '#FFFFFF',
  cardSecondary: '#F8FAFC',
  
  // Modern text colors
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textTertiary: '#64748B',
  textMuted: '#94A3B8',
  textOnPrimary: '#FFFFFF',
  textOnSecondary: '#FFFFFF',
  
  // Modern status colors
  success: '#10B981',
  successLight: '#34D399',
  successGradient: ['#10B981', '#34D399'] as const,
  warning: '#F59E0B',
  warningLight: '#FBBF24',
  warningGradient: ['#F59E0B', '#FBBF24'] as const,
  danger: '#EF4444',
  dangerLight: '#F87171',
  dangerGradient: ['#EF4444', '#F87171'] as const,
  info: '#3B82F6',
  infoLight: '#60A5FA',
  infoGradient: ['#3B82F6', '#60A5FA'] as const,
  
  // Modern border colors
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  borderDark: '#CBD5E1',
  
  // Special colors
  completed: '#10B981',
  pending: '#F59E0B',
  overdue: '#EF4444',
  
  // Modern UI colors
  glass: 'rgba(255, 255, 255, 0.8)',
  glassDark: 'rgba(255, 255, 255, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
};

export const dimensions = {
  borderRadius: 8,
  borderRadiusSmall: 4,
  borderRadiusLarge: 12,
  borderRadiusXL: 16,
  borderRadiusXXL: 24,
};

export const layout = {
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  shadowSmall: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  shadowLarge: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  glass: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
};
