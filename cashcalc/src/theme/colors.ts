export const Colors =  {
  // Primary Colors
  primary: {
    yellow: '#FACC15',
    gold: '#EAB308',
  },
  accent: {
    blue: '#2563EB',
    green: '#22C55E',
  },

  // Background Colors - Dark Theme
  dark: {
    background: '#0B0B0F',
    secondary: '#111827',
    card: '#141419',
    border: '#27272A',
  },

  // Background Colors - Light Theme
  light: {
    background: '#F8FAFC',
    card: '#FFFFFF',
    border: '#E5E7EB',
  },

  // Text Colors - Dark Theme
  darkText: {
    primary: '#FFFFFF',
    secondary: '#A1A1AA',
    muted: '#71717A',
  },

  // Text Colors - Light Theme
  lightText: {
    primary: '#111827',
    secondary: '#6B7280',
  },

  // Status Colors
  status: {
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },

  // Gradients
  gradients: {
    primary: ['#FACC15', '#EAB308'],
    success: ['#22C55E', '#16A34A'],
    info: ['#3B82F6', '#2563EB'],
    warning: ['#F59E0B', '#D97706'],
  },
};

export type ColorScheme = 'light' | 'dark';

export const getThemeColors = (scheme: ColorScheme) => ({
  primary: Colors.primary.yellow,
  primaryDark: Colors.primary.gold,
  accent: Colors.accent.blue,
  accentGreen: Colors.accent.green,
  
  background: scheme === 'dark' ? Colors.dark.background : Colors.light.background,
  secondary: scheme === 'dark' ? Colors.dark.secondary : Colors.light.background,
  card: scheme === 'dark' ? Colors.dark.card : Colors.light.card,
  border: scheme === 'dark' ? Colors.dark.border : Colors.light.border,
  
  text: scheme === 'dark' ? Colors.darkText.primary : Colors.lightText.primary,
  textSecondary: scheme === 'dark' ? Colors.darkText.secondary : Colors.lightText.secondary,
  textMuted: scheme === 'dark' ? Colors.darkText.muted : Colors.lightText.secondary,
  
  success: Colors.status.success,
  warning: Colors.status.warning,
  error: Colors.status.error,
  info: Colors.status.info,
  
  gradients: Colors.gradients,
});
