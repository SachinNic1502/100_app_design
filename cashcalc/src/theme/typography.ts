export const Typography = {
  // Font Families
  fonts: {
    regular: 'Inter-Regular',
    medium: 'Inter-Medium',
    semiBold: 'Inter-SemiBold',
    bold: 'Inter-Bold',
  },

  // Font Sizes
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 22,
    '3xl': 24,
    '4xl': 28,
    '5xl': 32,
    '6xl': 36,
  },

  // Font Weights
  weights: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },

  // Line Heights
  lineHeights: {
    xs: 16,
    sm: 20,
    base: 24,
    lg: 28,
    xl: 32,
    '2xl': 36,
    '3xl': 40,
  },

  // Letter Spacing
  letterSpacing: {
    xs: -0.5,
    sm: -0.25,
    base: 0,
    lg: 0.25,
    xl: 0.5,
  },
};

// Typography Styles
export const TextStyles = {
  // Headings
  h1: {
    fontFamily: Typography.fonts.bold,
    fontSize: Typography.sizes['4xl'],
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.lineHeights['3xl'],
    letterSpacing: Typography.letterSpacing.xs,
  },

  h2: {
    fontFamily: Typography.fonts.bold,
    fontSize: Typography.sizes['2xl'],
    fontWeight: Typography.weights.bold,
    lineHeight: Typography.lineHeights['2xl'],
    letterSpacing: Typography.letterSpacing.xs,
  },

  h3: {
    fontFamily: Typography.fonts.semiBold,
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.semiBold,
    lineHeight: Typography.lineHeights.lg,
    letterSpacing: Typography.letterSpacing.sm,
  },

  // Body Text
  bodyLarge: {
    fontFamily: Typography.fonts.regular,
    fontSize: Typography.sizes.base,
    fontWeight: Typography.weights.regular,
    lineHeight: Typography.lineHeights.base,
    letterSpacing: Typography.letterSpacing.base,
  },

  bodyMedium: {
    fontFamily: Typography.fonts.regular,
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.regular,
    lineHeight: Typography.lineHeights.sm,
    letterSpacing: Typography.letterSpacing.base,
  },

  bodySmall: {
    fontFamily: Typography.fonts.regular,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.regular,
    lineHeight: Typography.lineHeights.xs,
    letterSpacing: Typography.letterSpacing.sm,
  },

  // Labels
  label: {
    fontFamily: Typography.fonts.medium,
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    lineHeight: Typography.lineHeights.sm,
    letterSpacing: Typography.letterSpacing.sm,
  },

  caption: {
    fontFamily: Typography.fonts.regular,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.regular,
    lineHeight: Typography.lineHeights.xs,
    letterSpacing: Typography.letterSpacing.sm,
  },
};

export type TextStyleKey = keyof typeof TextStyles;
