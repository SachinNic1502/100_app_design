import { Colors, getThemeColors, ColorScheme } from './colors';
import { Typography, TextStyles, TextStyleKey } from './typography';
import { Shadows, ShadowKey } from './shadows';
import { Spacing, SpacingKey } from './spacing';

export interface Theme {
  colors: ReturnType<typeof getThemeColors>;
  typography: typeof Typography;
  textStyles: typeof TextStyles;
  shadows: typeof Shadows;
  spacing: typeof Spacing;
}

export const createTheme = (scheme: ColorScheme = 'dark'): Theme => ({
  colors: getThemeColors(scheme),
  typography: Typography,
  textStyles: TextStyles,
  shadows: Shadows,
  spacing: Spacing,
});

export { Colors, Typography, TextStyles, Shadows, Spacing };
export type { ColorScheme, TextStyleKey, ShadowKey, SpacingKey };
