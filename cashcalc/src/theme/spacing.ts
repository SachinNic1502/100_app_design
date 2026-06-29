export const Spacing = {
  // Base spacing unit (4px)
  base: 4,

  // Spacing scale
  xs: 4,    // 4px
  sm: 8,    // 8px
  md: 16,   // 16px
  lg: 24,   // 24px
  xl: 32,   // 32px
  '2xl': 48, // 48px
  '3xl': 64, // 64px
  '4xl': 96, // 96px

  // Component-specific spacing
  padding: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
  },

  margin: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
  },

  // Layout spacing
  container: {
    padding: 16,
    marginHorizontal: 16,
  },

  screen: {
    padding: 24,
    marginHorizontal: 24,
  },

  card: {
    padding: 20,
    margin: 8,
  },

  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginHorizontal: 8,
  },

  input: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginVertical: 8,
  },
};

export type SpacingKey = keyof typeof Spacing;
