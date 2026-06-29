import React from 'react';
import {
  View,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  padding?: number;
  margin?: number;
  radius?: number;
  shadow?: boolean;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  padding = 20,
  margin = 8,
  radius = 18,
  shadow = true,
  glass = false,
}) => {
  const theme = useTheme();

  const getCardStyles = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      backgroundColor: theme.colors.card,
      borderRadius: radius,
      padding,
      margin,
      borderWidth: 1,
      borderColor: theme.colors.border,
    };

    if (shadow) {
      Object.assign(baseStyle, theme.shadows.md);
    }

    if (glass) {
      baseStyle.backgroundColor = theme.colors.card + 'CC';
      baseStyle.borderWidth = 0;
    }

    return {
      ...baseStyle,
      ...style,
    };
  };

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={getCardStyles()}
        activeOpacity={0.8}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={getCardStyles()}>{children}</View>;
};
