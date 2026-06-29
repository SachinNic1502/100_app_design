import React from 'react';
import { View, ViewStyle } from 'react-native';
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
    className={`bg-slate-900/60 rounded-[36px] overflow-hidden border border-white/5 shadow-2xl ${className}`}
    style={style}
  >
    <LinearGradient
      colors={['rgba(255,255,255,0.03)', 'transparent']}
      style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 100 }}
    />
    {children}
  </MotiView>
);
