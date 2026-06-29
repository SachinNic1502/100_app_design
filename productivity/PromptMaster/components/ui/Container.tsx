import React from 'react';
import { View, KeyboardAvoidingView, Platform, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { height } = Dimensions.get('window');

interface ContainerProps {
  children: React.ReactNode;
  gradientColors?: string[];
  gradientHeight?: number;
  scrollable?: boolean;
}

export const Container = ({ 
  children, 
  gradientColors = ['rgba(59, 130, 246, 0.2)', 'transparent'],
  gradientHeight = height * 0.4,
  scrollable = false
}: ContainerProps) => {
  const Content = scrollable ? ScrollView : View;
  
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-slate-950"
    >
      <LinearGradient
        colors={gradientColors as [string, string]}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: gradientHeight }}
      />
      {children}
    </KeyboardAvoidingView>
  );
};
