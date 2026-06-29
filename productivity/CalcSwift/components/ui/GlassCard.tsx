import React from 'react';
import { View, StyleSheet, Platform, ViewProps } from 'react-native';
import { BlurView } from 'expo-blur';
import { MotiView } from 'moti';

interface GlassCardProps extends ViewProps {
  children: React.ReactNode;
  intensity?: number;
  className?: string;
  delay?: number;
}

export const GlassCard = ({ 
  children, 
  intensity = 70, 
  className = "", 
  delay = 0,
  style,
  ...props 
}: GlassCardProps) => {
  const isWeb = Platform.OS === 'web';

  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ delay, type: 'timing', duration: 600 }}
      style={[{ borderRadius: 32, overflow: 'hidden' }, style]}
      {...props}
    >
      {/* High-Refraction Border Effect */}
      <View style={[StyleSheet.absoluteFill, { 
        borderRadius: 32, 
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.9)', 
        zIndex: 10
      }]} pointerEvents="none" />
      
      <View style={[StyleSheet.absoluteFill, { 
        borderRadius: 31, 
        borderWidth: 1.5,
        borderColor: 'rgba(226, 232, 240, 0.4)', // Slate-200 subtle edge
        margin: 1.5,
        zIndex: 5
      }]} pointerEvents="none" />

      {isWeb ? (
        <View 
          className={`bg-white/80 ${className}`}
          style={{ 
            backdropFilter: 'blur(32px)', 
            boxShadow: '0 12px 48px -12px rgba(0, 0, 0, 0.08)',
            flex: 1
          }}
        >
          {children}
        </View>
      ) : (
        <BlurView 
          intensity={intensity} 
          tint="light" 
          className={`bg-white/90 ${className}`}
          style={{ flex: 1 }}
        >
          {children}
        </BlurView>
      )}
    </MotiView>
  );
};
