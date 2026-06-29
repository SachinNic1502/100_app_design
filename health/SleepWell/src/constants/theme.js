// SleepWell - Sleep-focused color palette and design tokens
export const colors = {
  // Sleep-themed colors
  primary: '#4F46E5', // Indigo-600
  primaryDark: '#3730A3', // Indigo-800
  secondary: '#7C3AED', // Purple-600
  accent: '#EC4899', // Pink-500
  
  // Sleep cycle colors
  deepSleep: '#1E293B', // Slate-800
  lightSleep: '#64748B', // Slate-500
  remSleep: '#8B5CF6', // Violet-500
  awake: '#F59E0B', // Amber-500
  
  // Backgrounds
  surface: '#F8FAFC', // Slate-50
  background: '#FFFFFF',
  card: 'rgba(255, 255, 255, 0.9)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  
  // Typography
  textPrimary: '#1F2937', // Gray-800
  textSecondary: '#6B7280', // Gray-500
  textMuted: '#9CA3AF', // Gray-400
  textLight: '#FFFFFF',
  
  // Status
  success: '#10B981', // Emerald-500
  warning: '#F59E0B', // Amber-500
  error: '#EF4444', // Red-500
  info: '#3B82F6', // Blue-500
  
  // Borders
  border: '#E5E7EB', // Gray-200
  borderLight: '#F3F4F6', // Gray-100
};

export const typography = {
  // Font families
  header: 'System',
  subHeader: 'System',
  body: 'System',
  mono: 'System',
  
  // Font weights
  bold: '700',
  semiBold: '600',
  medium: '500',
  regular: '400',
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
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const dimensions = {
  borderRadius: 12,
  shadowRadius: 8,
  buttonHeight: 48,
  cardPadding: 16,
};

export const layout = {
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  shadowLarge: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
};
