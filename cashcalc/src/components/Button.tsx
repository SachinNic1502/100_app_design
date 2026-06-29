import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../hooks/useTheme';

interface ButtonProps {
  title: string | React.ReactNode;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
  textStyle,
}) => {
  const theme = useTheme();

  const getButtonStyles = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      ...theme.shadows.md,
    };

    const sizeStyles = {
      sm: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        minHeight: 36,
      },
      md: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        minHeight: 44,
      },
      lg: {
        paddingHorizontal: 32,
        paddingVertical: 16,
        minHeight: 52,
      },
    };

    const variantStyles = {
      primary: {
        backgroundColor: theme.colors.primary,
      },
      secondary: {
        backgroundColor: theme.colors.card,
        borderWidth: 1,
        borderColor: theme.colors.border,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: theme.colors.primary,
      },
      ghost: {
        backgroundColor: 'transparent',
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      opacity: disabled ? 0.5 : 1,
      ...(fullWidth && { width: '100%' }),
      ...style,
    };
  };

  const getTextStyles = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontFamily: theme.typography.fonts.medium,
      fontWeight: '500' as const,
    };

    const sizeStyles = {
      sm: {
        fontSize: theme.typography.sizes.sm,
        lineHeight: theme.typography.lineHeights.sm,
      },
      md: {
        fontSize: theme.typography.sizes.base,
        lineHeight: theme.typography.lineHeights.base,
      },
      lg: {
        fontSize: theme.typography.sizes.lg,
        lineHeight: theme.typography.lineHeights.lg,
      },
    };

    const variantStyles = {
      primary: {
        color: '#000000',
      },
      secondary: {
        color: theme.colors.text,
      },
      outline: {
        color: theme.colors.primary,
      },
      ghost: {
        color: theme.colors.primary,
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...textStyle,
    };
  };

  const renderContent = () => {
    if (loading) {
      return <ActivityIndicator size="small" color={getTextStyles().color} />;
    }

    const iconElement = icon && (
      <View style={{ marginHorizontal: 4 }}>
        {icon}
      </View>
    );

    return (
      <>
        {iconPosition === 'left' && iconElement}
        {typeof title === 'string' ? (
          <Text style={getTextStyles()}>{title}</Text>
        ) : (
          title
        )}
        {iconPosition === 'right' && iconElement}
      </>
    );
  };

  if (variant === 'primary' && !disabled) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={getButtonStyles()}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={theme.colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            flex: 1,
            borderRadius: 14,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            paddingHorizontal: size === 'sm' ? 16 : size === 'md' ? 24 : 32,
            paddingVertical: size === 'sm' ? 8 : size === 'md' ? 12 : 16,
            minHeight: size === 'sm' ? 36 : size === 'md' ? 44 : 52,
          }}
        >
          {renderContent()}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={getButtonStyles()}
      activeOpacity={0.8}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};
