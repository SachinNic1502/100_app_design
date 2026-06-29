import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { getThemeColors } from '../../theme/colors';

interface ChipProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'small' | 'medium';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = 'default',
  size = 'medium',
  style,
  textStyle,
}) => {
  const colors = getThemeColors('light');

  const getChipStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      alignSelf: 'flex-start',
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 4,
    };

    const sizeStyles = {
      small: {
        paddingHorizontal: 8,
        paddingVertical: 2,
      },
      medium: {
        paddingHorizontal: 12,
        paddingVertical: 4,
      },
    };

    const variantStyles = {
      default: {
        backgroundColor: colors.secondary,
        borderWidth: 1,
        borderColor: colors.border,
      },
      success: {
        backgroundColor: `${colors.success}20`,
        borderWidth: 1,
        borderColor: colors.success,
      },
      warning: {
        backgroundColor: `${colors.warning}20`,
        borderWidth: 1,
        borderColor: colors.warning,
      },
      error: {
        backgroundColor: `${colors.error}20`,
        borderWidth: 1,
        borderColor: colors.error,
      },
      info: {
        backgroundColor: `${colors.info}20`,
        borderWidth: 1,
        borderColor: colors.info,
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...style,
    };
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontWeight: '500',
    };

    const sizeStyles = {
      small: {
        fontSize: 12,
      },
      medium: {
        fontSize: 14,
      },
    };

    const variantStyles = {
      default: {
        color: colors.textSecondary,
      },
      success: {
        color: colors.success,
      },
      warning: {
        color: colors.warning,
      },
      error: {
        color: colors.error,
      },
      info: {
        color: colors.info,
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...textStyle,
    };
  };

  return (
    <View style={getChipStyle()}>
      <Text style={getTextStyle()}>{label}</Text>
    </View>
  );
};
