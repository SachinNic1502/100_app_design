import React from 'react';
import { ViewStyle, Platform, View } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: ViewStyle;
}

export const GlassCard = ({ children, className = '', delay = 0, style }: GlassCardProps) => (
  <MotiView
    from={{ opacity: 0, scale: 0.98, translateY: 15 }}
    animate={{ opacity: 1, scale: 1, translateY: 0 }}
    transition={{ type: 'spring', damping: 20, delay }}
    className={`bg-white rounded-[32px] overflow-hidden shadow-2xl shadow-slate-200/50 ${className}`}
    style={[
      style, 
      Platform.OS === 'web' ? { 
        backdropFilter: 'blur(24px)',
        boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(255, 255, 255, 1) inset, 0 0 0 1px rgba(15, 23, 42, 0.04)' 
      } : {}
    ] as any}
  >
    {/* High-Refraction Glass Border (Top Highlight) */}
    <View 
      className="absolute top-0 left-0 right-0 h-[1.5px] bg-white opacity-80 z-10" 
      style={{ shadowColor: '#FFFFFF', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 1, shadowRadius: 2 }}
    />
    
    {/* High-Refraction Glass Border (Base Edge) */}
    <View className="absolute inset-0 border-[1.5px] border-slate-100/60 rounded-[32px] pointer-events-none" />

    <LinearGradient
      colors={['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.3)']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
    />
    
    <View className="flex-1 z-20">
      {children}
    </View>
  </MotiView>
);
