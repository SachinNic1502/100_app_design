import { ReactNode } from 'react';
import { View, StyleSheet, useWindowDimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface ContainerProps {
  children: ReactNode;
  gradientColors?: string[];
  scrollable?: boolean;
  className?: string;
  useMaxWidth?: boolean;
}

export const Container = ({ 
  children, 
  gradientColors = ['#F8FAFC', '#FFFFFF'], 
  scrollable = false,
  className = "",
  useMaxWidth = true,
}: ContainerProps) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isWide = width > 768;

  const content = (
    <View 
      className={`flex-1 ${className}`}
      style={[
        isWide && useMaxWidth && { maxWidth: 1200, alignSelf: 'center', width: '100%' }
      ]}
    >
      {children}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <LinearGradient
        colors={gradientColors}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      
      {scrollable ? (
        <ScrollView 
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </View>
  );
};
