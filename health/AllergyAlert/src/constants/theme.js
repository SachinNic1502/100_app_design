// AllergyAlert - Theme Constants
export const colors = {
  // Primary Colors
  primary: '#DC2626', // Red-600 (Allergy Alert theme)
  primaryDark: '#991B1B', // Red-800
  primaryLight: '#FEE2E2', // Red-100
  
  // Status Colors
  success: '#10B981', // Green-500
  warning: '#F59E0B', // Amber-500
  error: '#EF4444', // Red-500
  info: '#3B82F6', // Blue-500
  
  // Neutral Colors
  surface: '#FFFFFF',
  background: '#F8FAFC',
  card: '#FFFFFF',
  border: '#E5E7EB',
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  
  // Allergy Specific Colors
  allergy: '#DC2626',
  safe: '#10B981',
  caution: '#F59E0B',
  danger: '#991B1B',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const dimensions = {
  borderRadius: 12,
  borderRadiusLarge: 16,
  borderRadiusXL: 24,
  padding: 16,
  margin: 16,
};

export const typography = {
  // Font families will be added based on the design system
  header: 'System',
  subHeader: 'System',
  body: 'System',
  mono: 'System',
};

export const layout = {
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  shadowLarge: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6.27,
    elevation: 10,
  },
};
