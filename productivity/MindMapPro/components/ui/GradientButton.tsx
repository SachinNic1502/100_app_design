import React from 'react';
import { Text, TouchableOpacity, ActivityIndicator, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

interface GradientButtonProps {
  onPress: () => void;
  title: string;
  icon?: React.ReactNode;
  loading?: boolean;
  className?: string;
  colors?: string[];
  variant?: 'primary' | 'success' | 'danger';
}

export const GradientButton = ({ 
  onPress, 
  title, 
  icon, 
  loading = false, 
  className = '',
  colors,
  variant = 'primary'
}: GradientButtonProps) => {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  const getColors = () => {
    if (colors) return colors;
    switch (variant) {
      case 'success': return ['#10B981', '#059669'];
      case 'danger': return ['#EF4444', '#DC2626'];
      default: return ['#2563EB', '#4F46E5'];
    }
  };

  return (
    <TouchableOpacity 
      onPress={handlePress} 
      activeOpacity={0.8}
      disabled={loading}
      className={`rounded-[32px] shadow-lg ${className}`}
    >
      <LinearGradient
        colors={getColors() as [string, string]}
        start={[0, 0]}
        end={[1, 1]}
        style={{ borderRadius: 32, paddingVertical: 18, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            {icon && <View className="mr-3">{icon}</View>}
            <Text className="text-white font-outfitSemi text-lg tracking-tight">{title}</Text>
          </>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};
