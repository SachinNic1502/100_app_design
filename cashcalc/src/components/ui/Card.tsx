import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { getThemeColors } from '../../theme/colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'outlined' | 'glass';
  padding?: number;
  margin?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = 'default',
  padding = 16,
  margin = 0,
}) => {
  const colors = getThemeColors('light'); // Will be updated with theme context

  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: 18,
      padding,
      margin,
      backgroundColor: colors.card,
    };

    const variantStyles = {
      default: {
        borderWidth: 1,
        borderColor: colors.border,
      },
      elevated: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 6,
        borderWidth: 1,
        borderColor: colors.border,
      },
      outlined: {
        borderWidth: 2,
        borderColor: colors.border,
        backgroundColor: 'transparent',
      },
      glass: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
      },
    };

    return {
      ...baseStyle,
      ...variantStyles[variant],
      ...style,
    };
  };

  return <View style={getCardStyle()}>{children}</View>;
};

interface CardHeaderProps {
  title?: string;
  subtitle?: string;
  rightComponent?: React.ReactNode;
  style?: ViewStyle;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  rightComponent,
  style,
}) => {
  const colors = getThemeColors('light');

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        },
        style,
      ]}
    >
      <View style={{ flex: 1 }}>
        {title && (
          <View
            style={{
              fontSize: 18,
              fontWeight: '600',
              color: colors.text,
              marginBottom: subtitle ? 4 : 0,
            }}
          >
            {title}
          </View>
        )}
        {subtitle && (
          <View
            style={{
              fontSize: 14,
              color: colors.textSecondary,
            }}
          >
            {subtitle}
          </View>
        )}
      </View>
      {rightComponent && <View>{rightComponent}</View>}
    </View>
  );
};

interface CardContentProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  style,
}) => {
  return <View style={style}>{children}</View>;
};
