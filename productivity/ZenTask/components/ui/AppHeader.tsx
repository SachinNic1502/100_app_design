import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { Pressable } from 'react-native';

interface AppHeaderProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

export function AppHeader({ title, showBack = false, rightAction }: AppHeaderProps) {
  const router = useRouter();

  return (
    <View className="flex-row items-center justify-between px-6 pt-14 pb-4 bg-surface z-10 border-b border-transparent">
      {showBack ? (
        <Pressable onPress={() => router.back()} className="p-2 -ml-2 rounded-full active:bg-slate-800">
          <ChevronLeft color="#F8FAFC" size={24} />
        </Pressable>
      ) : (
        <View className="w-10" />
      )}
      
      <Text className="text-neutral-lead font-outfit text-xl flex-1 text-center">
        {title}
      </Text>
      
      <View className="w-10 items-end">
        {rightAction}
      </View>
    </View>
  );
}
