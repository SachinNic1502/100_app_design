import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  floating?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  labelStyle,
  floating = false,
  value,
  onChangeText,
  onFocus,
  onBlur,
  ...props
}) => {
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const getInputContainerStyles = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 2,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: theme.colors.background,
      borderColor: error
        ? theme.colors.error
        : isFocused
        ? theme.colors.primary
        : theme.colors.border,
    };

    return {
      ...baseStyle,
      ...containerStyle,
    };
  };

  const getInputStyles = (): TextStyle => {
    const baseStyle: TextStyle = {
      flex: 1,
      fontFamily: theme.typography.fonts.regular,
      fontSize: theme.typography.sizes.base,
      color: theme.colors.text,
      paddingVertical: 0,
    };

    return {
      ...baseStyle,
      ...inputStyle,
    };
  };

  const getLabelStyles = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontFamily: theme.typography.fonts.medium,
      fontSize: theme.typography.sizes.sm,
      color: error
        ? theme.colors.error
        : isFocused
        ? theme.colors.primary
        : theme.colors.textSecondary,
      marginBottom: 8,
    };

    return {
      ...baseStyle,
      ...labelStyle,
    };
  };

  const getErrorStyles = (): TextStyle => {
    return {
      fontFamily: theme.typography.fonts.regular,
      fontSize: theme.typography.sizes.xs,
      color: theme.colors.error,
      marginTop: 4,
    };
  };

  return (
    <View>
      {label && <Text style={getLabelStyles()}>{label}</Text>}
      
      <View style={getInputContainerStyles()}>
        {leftIcon && (
          <View style={{ marginRight: 12 }}>
            {leftIcon}
          </View>
        )}
        
        <TextInput
          style={getInputStyles()}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholderTextColor={theme.colors.textMuted}
          {...props}
        />
        
        {rightIcon && (
          <View style={{ marginLeft: 12 }}>
            {rightIcon}
          </View>
        )}
      </View>
      
      {error && <Text style={getErrorStyles()}>{error}</Text>}
    </View>
  );
};
