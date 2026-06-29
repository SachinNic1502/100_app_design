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
  gradientColors = ['rgba(79, 70, 229, 0.08)', 'transparent'],
  gradientHeight = height * 0.4,
  scrollable = false
}: ContainerProps) => {
  const Content = scrollable ? ScrollView : View;
  
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-surface"
    >
      <LinearGradient
        colors={gradientColors as [string, string]}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: gradientHeight, width: '100%', zIndex: -1 }}
      />
      <View className="flex-1 w-full max-w-5xl mx-auto">
        {scrollable ? (
          <ScrollView 
            className="flex-1 w-full" 
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <View className="flex-1 w-full">
            {children}
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};
