import React from 'react';
import { Pressable, Text, PressableProps } from 'react-native';
import { MotiView } from 'moti';
import * as Haptics from 'expo-haptics';

interface GradientButtonProps extends PressableProps {
  children: React.ReactNode;
  className?: string;
  textClassName?: string;
}

export function GradientButton({ children, className = '', textClassName = '', onPress, ...props }: GradientButtonProps) {
  return (
    <MotiView
      from={{ scale: 1 }}
      animate={{ scale: 1 }}
      className={`rounded-xl overflow-hidden shadow-lg ${className}`}
    >
      <Pressable
        onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
        onPress={onPress}
        className="bg-primary-start w-full items-center justify-center p-4 active:opacity-80 transition-opacity"
        {...props}
      >
        {typeof children === 'string' ? (
          <Text className={`text-neutral-lead font-outfitSemi text-lg ${textClassName}`}>
            {children}
          </Text>
        ) : (
          children
        )}
      </Pressable>
    </MotiView>
  );
}
